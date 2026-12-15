---
tags: [devops, deployment, variables, milestone-2, pps]
aliases: [Live Variable Registry, T151 variables]
status: accepted
---
# 🔐 Live Environment — Variable Registry (T151)

> [!abstract] Summary
> Every variable, secret and file that the CP live environment on Oracle Cloud needs, by machine. The live environment is described in K96: a merge to `main` of `cps-customer-portal-code` builds arm64 images and deploys shared Machine 4, then Machines 1 and 2, through the workflow `.github/workflows/deploy-live.yml`. This note lists names, purpose, where each value lives, who owns it and what breaks when it changes. **No value is written here.** Secrets live only in the `.env` file of each machine (mode 600, written by the lead) or in the secrets of the code repository. Local development uses its own variables in `deploy/compose/.env.example` of the code repository and is not covered here.

**Navigation:** ⬆ [[technical-documents/devops/00-index|DevOps]] · Decision: [[design-rationales/01-decisions-log|Decisions Log]] (K96, K94, K77, K78) · Issue: cps-customer-portal-master#285 · Code: `cps-customer-portal-code/deploy/live/`, `deploy/telemetry/`, `.github/workflows/deploy-live.yml`

## Contents
1. Where values live
2. CI: GitHub Actions
3. Shared Machine 4: `~/cp-m4/.env`
4. Machines 1 and 2: `~/cp-services/.env` and files
5. `cp-db`: `~/cp-db/.env`
6. Temporary parts on Machine 4
7. Homelab telemetry: `deploy/telemetry/.env`
8. How to change a value

## 1. Where values live

| Place | Holds | Written by | Read by |
|---|---|---|---|
| Secrets of `cps-customer-portal-code` (repository settings) | SSH key, known hosts and user of the deploy | Lead | `deploy-live.yml` |
| `~/cp-m4/.env` on shared Machine 4 | Eureka and rate-limit passwords, `IMAGE_TAG` | Lead (passwords), workflow (`IMAGE_TAG`) | `deploy/live/m4-cp.yml` |
| `~/cp-services/.env` on Machines 1 and 2 | Database, Redis, Kafka and Eureka passwords, own Tailscale address, activation URL, `IMAGE_TAG` | Lead (all but `IMAGE_TAG`), workflow (`IMAGE_TAG`) | `deploy/live/services.yml` |
| `~/cp-db/.env` on `cp-db` | Database and Redis passwords; the master copy of every CP live password | Lead | Compose file on `cp-db` (outside the repository) |
| `deploy/telemetry/.env` on the lead's homelab | Grafana password and bind address, one-use Tailscale key | Lead | `deploy/telemetry/compose.yml` |

A password used on two machines (for example `DB_PW_IDENTITY` on `cp-db` and on Machines 1 and 2) has the same value in each `.env`. The copy on `cp-db` is the master; the others are copied from it.

## 2. CI: GitHub Actions

| Variable | Purpose | Scope | Required | Source/owner | Value rules/default | Secret? | Change impact |
|---|---|---|---|---|---|---|---|
| `LIVE_SSH_KEY` | Private key the workflow uses to SSH into Machines 1, 2 and 4 as the deploy user | Repository secret, jobs `deploy-*` and `smoke-test` | Yes | Lead; the matching public key is in `~/.ssh/authorized_keys` of the deploy user on each machine | ed25519, no passphrase, used only by CI | Yes | Deploys fail at SSH until the new public key is on every machine |
| `LIVE_KNOWN_HOSTS` | `ssh-keyscan` lines of every machine, so SSH checks the host key | Repository secret, same jobs | Yes | Lead | One line per host key of Machines 1, 2 and 4 | No (public data), kept as a secret to stay next to the key | A rebuilt VM gets a new host key: update this or SSH refuses |
| `LIVE_USER` | Deploy user on the machines | Repository secret, same jobs | Yes | Lead | `lam` today | No | Must exist with Docker rights on every machine |
| `GITHUB_TOKEN` | Pushes images to GHCR (job `images`) and lets each machine pull them during the deploy | Given by GitHub per run | Yes | GitHub | `packages: write` only in job `images`, `packages: read` elsewhere | Yes | None to manage; it expires with the run |
| `M4_HOST` | Public address of Machine 4, used for SSH | Workflow `env` | Yes | Lead | IP of `shared-m4-gateway` | No | Change when Machine 4 is rebuilt |
| `IMAGE_TAG` | Tag of every image, written into each machine's `.env` | Workflow `env` | Yes | Workflow | The full commit SHA of `main` | No | Rollback sets it back to the previous tag (see `deploy/README.md`) |

The addresses of Machines 1 and 2 are written in the deploy jobs of the workflow, next to `M4_HOST`.

## 3. Shared Machine 4: `~/cp-m4/.env`

Machine 4 is shared with Team 17; Bach (Team 17) keeps the shared part (K80). CP's part is in `deploy/live/m4-cp.yml`.

| Variable | Purpose | Scope | Required | Source/owner | Value rules/default | Secret? | Change impact |
|---|---|---|---|---|---|---|---|
| `EUREKA_PASSWORD` | Password of user `cp` on Eureka CP (BE-U06); the Gateway also uses it to read the registry | Machine 4, and the same value on Machines 1 and 2 | Yes | Lead | Random, at least 32 characters | Yes | Change on Machines 4, 1 and 2 together, then restart all three, or services stop registering |
| `REDIS_PW_RATE_LIMIT` | Password of the Gateway's rate-limit Redis (`cp-rate-limit-store`) | Machine 4 | Yes | Lead | Random, at least 32 characters | Yes | Restart the Gateway and the Redis together |
| `IMAGE_TAG` | Image tag of Eureka CP and Gateway CP | Machine 4 | Yes | Workflow | Commit SHA | No | Written by every deploy |

Fixed in the Compose file, not in `.env`: Eureka CP on `100.119.119.34:8762`, Gateway CP on `8180` (Tailscale and localhost), its management port `9180` (Tailscale only), node-exporter `9100` and cAdvisor `8089` (Tailscale only, agreed with Team 17 on 15/12).

## 4. Machines 1 and 2: `~/cp-services/.env` and files

Both machines run the same `deploy/live/services.yml`; only `HOST_TS_IP` differs.

| Variable | Purpose | Scope | Required | Source/owner | Value rules/default | Secret? | Change impact |
|---|---|---|---|---|---|---|---|
| `HOST_TS_IP` | The machine's own Tailscale address: services publish their ports only there and register it in Eureka CP | Machines 1 and 2, different value each | Yes | Lead | `tailscale ip -4` of that machine | No | Wrong value: the Gateway cannot reach that instance |
| `EUREKA_PASSWORD` | Registration with Eureka CP | Machines 1 and 2 | Yes | Lead | Same value as on Machine 4 | Yes | See section 3 |
| `DB_PW_IDENTITY`, `DB_PW_NOTIFICATION`, `DB_PW_PREMIUM`, `DB_PW_REVIEW`, `DB_PW_ORDER` | Password of each service's database user on `cp-db` | Machines 1 and 2 | Yes | Lead; master copy on `cp-db` | Random, at least 32 characters; search-service has no database | Yes | Change on `cp-db` first, then here, then restart that service |
| `REDIS_PW_TOKEN_STORE` | Token revocation store of identity-service (`cp-db` port 16380) | Machines 1 and 2 | Yes | Lead | Same as on `cp-db` | Yes | Restart identity-service |
| `REDIS_PW_IDENTITY_CACHE`, `REDIS_PW_SEARCH`, `REDIS_PW_REVIEW`, `REDIS_PW_PREMIUM` | Cache of each service on `cp-db` (ports 16381 to 16384) | Machines 1 and 2 | Yes | Lead | Same as on `cp-db` | Yes | Restart that service |
| `KAFKA_PW_IDENTITY`, `KAFKA_PW_SEARCH`, `KAFKA_PW_NOTIFICATION`, `KAFKA_PW_PREMIUM`, `KAFKA_PW_REVIEW`, `KAFKA_PW_ORDER` | SCRAM password of each service's Kafka user (K75, K78) | Machines 1 and 2 | Yes | Broker owner (temporary broker: lead; real broker: Team 17) | Given by the broker owner | Yes | Change when CP moves to Team 17's broker |
| `ACTIVATION_PAGE_URL` | Link in the account activation email | Machines 1 and 2, identity-service | Yes | Lead | Frontend URL ending in `/activate`; placeholder `https://app-cp.roomscanner.me/activate` until the domain is set | No | New emails carry the new link after a restart |
| `IMAGE_TAG` | Image tag of the six services | Machines 1 and 2 | Yes | Workflow | Commit SHA | No | Written by every deploy |

Files in `~/cp-services/`, read only by the containers:

| File | Purpose | Owner | Secret? | Change impact |
|---|---|---|---|---|
| `kafka-ca.crt` | CA that signed the Kafka broker's certificate (K78) | Broker owner | No | Replace when CP moves to Team 17's broker, then restart the services |
| `identity-token-key.pem` | Private key (PKCS#8) that signs access tokens; the same file on both machines | Lead | Yes (mode 400, owner uid 10001) | A new key logs every customer out |

Fixed in the Compose file: Kafka bootstrap `100.119.119.34:9093` with `SASL_SSL`, Eureka CP at `100.119.119.34:8762`, databases and caches at `100.79.33.120`.

## 5. `cp-db`: `~/cp-db/.env`

`cp-db` is in Hai's Oracle account and the lead runs it. Its Compose file and `create-databases.sh` are on the machine, not in the repository. Every port is bound to its Tailscale address `100.79.33.120` only.

| Variable | Purpose | Required | Value rules | Secret? | Change impact |
|---|---|---|---|---|---|
| `DB_PW_*` (identity, notification, premium, review, order) | Database users of the five PostgreSQL instances (ports 15432 to 15436) | Yes | Master copy; same names as on Machines 1 and 2 | Yes | See section 4 |
| `REDIS_PW_*` (token store, identity cache, search, review, premium) | The five Redis instances (ports 16380 to 16384) | Yes | Master copy | Yes | See section 4 |
| `REDIS_PW_RATE_LIMIT`, `EUREKA_PASSWORD` | Kept here as the master copy only; used on Machine 4 | Yes | Master copy | Yes | See section 3 |

The exporters of `cp-db` run from `deploy/live/cpdb-exporters.yml` in `~/cp-db-exporters/` and need no variable.

## 6. Temporary parts on Machine 4

Until Team 17 runs the squad's Kafka broker (K78) and Edge Proxy (K77), the lead runs two temporary parts on Machine 4 by hand (K96). They are not deployed by the workflow.

| Place | Holds | Ends when |
|---|---|---|
| `~/cp-kafka-tmp/.env` | The six SCRAM passwords of the CP Kafka users, matching `KAFKA_PW_*` on Machines 1 and 2; its own CA | Team 17's broker is up; Team 17 removes it with `docker compose down -v`, and CP swaps `kafka-ca.crt` and `KAFKA_PW_*` |
| `~/cp-edge-tmp/` | Caddy in front of Gateway CP; no secret | Team 17's Edge Proxy and the `api-cp` DNS record are up |

## 7. Homelab telemetry: `deploy/telemetry/.env`

| Variable | Purpose | Required | Value rules | Secret? | Change impact |
|---|---|---|---|---|---|
| `GRAFANA_ADMIN_PASSWORD` | Grafana user `admin` | Yes | `openssl rand -hex 16` | Yes | Change in Grafana too, since the stored user keeps the first value |
| `GRAFANA_BIND` | Address Grafana listens on: the homelab's address in the lead's own tailnet | No; `127.0.0.1` if empty | Never `0.0.0.0` | No | Restart Grafana |
| `TS_AUTHKEY` | One-use key with `tag:cp-telemetry` from the squad tailnet owner (Hai) | First start only | Remove from `.env` after the first start | Yes | None after the first start; the login is kept in the `tailscale-state` volume |

## 8. How to change a value

1. Change the master copy first (`cp-db` for passwords, the broker owner for Kafka).
2. Edit the `.env` of every machine that uses it (sections 3 and 4), keeping mode 600.
3. Restart the affected containers on that machine with `docker compose up -d`; for Eureka, do Machine 4 first, then Machines 1 and 2.
4. Check the smoke test by running the workflow `Deploy live` by hand ("Run workflow"), or the Prometheus targets on the homelab.
5. A new variable goes into the Compose file with `${NAME:?missing in .env}`, into this note in the same pull request, and into every machine's `.env` before the merge.

## 🔗 Liên kết kiến thức
- [[technical-documents/devops/00-index|DevOps]]
- [[design-rationales/01-decisions-log|Decisions Log]] (K96 live environment, K94 Eureka of CP, K77 TLS of `api-cp`, K78 Kafka over TLS, K80 shared part of Machine 4)
