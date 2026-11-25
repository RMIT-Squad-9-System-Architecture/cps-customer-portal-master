---
tags: [sdd, data-model, premium-service, milestone-1, pps]
aliases: [Premium Service Data Model, T09]
status: in-review
---
# 🗄️ Premium Service — Data Model (T09)

> [!abstract] Summary
> (write last)

**Navigation:** ⬆ [[technical-documents/sdd/00-index|SDD]] · Issue: cps-customer-portal-master#10 · Conventions: [[technical-documents/sdd/04-data-model-conventions|Data model conventions]]

## Contents
1. Databases owned by premium-service
2. Tables
3. Shard key
4. Kafka events and replicated data
5. Redis keys
6. Field names against the API contract
7. Requirement walk-through (M1-P01)
8. Design decisions and trade-offs

## 1. Databases owned by premium-service

| Database | Technology | Holds | Sharded |
|---|---|---|---|
| `premium_db` | PostgreSQL | `membership`, `premium_purchase`, `regional_event`, `event_favorite`, `event_suggestion`, `outbox_message` | No |

Assumption: premium data is small (one membership row per customer, a few hundred events per year), so the database is not sharded. The database has its own connection string used only by premium-service (BE-U03).

## 2. Tables

### 2.1 membership

The current Premium state of one customer.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| customer_id | UUID | PK, RF | Account ID from the token; identity-service owns the customer | `customerId` |
| tier | ENUM(STANDARD, PREMIUM) | | Enum `MembershipTier`. Premium is active on a date when `tier` is `PREMIUM` and the date is not after `valid_until` | `MembershipInfo.tier` |
| valid_from | DATE NULL | | Null while the customer is Standard | |
| valid_until | DATE NULL | | Last day of Premium; null while Standard | `MembershipInfo.validUntil` |
| updated_at | TIMESTAMPTZ | | | |
| version | INT | | Optimistic lock, so the expiry job and a purchase cannot overwrite each other | |

### 2.2 premium_purchase

One attempt to buy Premium. Every attempt is kept, including failed ones.

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| purchase_id | UUID | PK | | |
| customer_id | UUID | RF | Account ID from the token; identity-service owns the customer | |
| amount_value | NUMERIC(10,2) | | `100.00` | |
| currency | CHAR(3) | | `USD` | |
| paypal_order_id | VARCHAR(40) | UK | PayPal order created for this attempt | |
| paypal_capture_id | VARCHAR(40) NULL | | Set when the capture succeeds | |
| status | ENUM(CREATED, APPROVED, CAPTURED, FAILED) | | State machine in section 8 | |
| failure_message | VARCHAR(500) NULL | | PayPal's error, shown to the customer | |
| period_start | DATE NULL | | Filled only when `CAPTURED` | |
| period_end | DATE NULL | | Filled only when `CAPTURED`; copied to `membership.valid_until` in the same transaction | |
| created_at | TIMESTAMPTZ | | | |
| captured_at | TIMESTAMPTZ NULL | | | |

### 2.3 regional_event

An event created by an admin (CP-EVENT-S01).

| Column | Type | Key | Rule | Contract field |
|---|---|---|---|---|
| event_id | UUID | PK | | `event.eventId` |
| name | VARCHAR(120) | | | `event.name` |
| summary | VARCHAR(300) | | Brief text shown in the notification | `event.summary` |
| description | TEXT | | Full content, shown only to active Premium customers | |
| city_code | VARCHAR(6) | FK | City from `city_replica`, for example `VN-SGN` | `event.city.cityCode` |
| start_date | DATE | | Local date in the time zone of the event's city | `event.startDate` |
| end_date | DATE | | `CHECK (end_date >= start_date)` | `event.endDate` |
| status | ENUM(PUBLISHED, ARCHIVED) | | State machine in section 8 | |
| created_by | UUID | RF | Admin account ID from the token; identity-service owns it | |
| created_at | TIMESTAMPTZ | | | |
| updated_at | TIMESTAMPTZ | | | |

## 3. Shard key

## 4. Kafka events and replicated data

## 5. Redis keys

## 6. Field names against the API contract

## 7. Requirement walk-through (M1-P01)

## 8. Design decisions and trade-offs

## 🔗 Liên kết kiến thức
- [[technical-documents/sdd/04-data-model-conventions|Data model conventions of the squad]]
- [[technical-documents/sdd/01-review-service-data-model|Review service data model (T34), the CP example]]