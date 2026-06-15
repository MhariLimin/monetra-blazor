# Data Model

## Customer

Stores name, email, company, status, subscriptions, and invoices. Email is
unique.

## Subscription

Belongs to a customer and stores plan, amount, billing cycle, status, and date
range. Status changes create SubscriptionHistory rows.

## Invoice and Payment

An invoice belongs to a customer and may reference a subscription. Payments
belong to invoices and preserve amount, time, method, reference, and actor.

## Activity

Captures important customer, subscription, invoice, payment, and system events
for dashboard visibility and future audit reporting.

## Identity

ASP.NET Identity tables store users, password hashes, claims, roles, tokens, and
role membership. Business tables do not store credentials.
