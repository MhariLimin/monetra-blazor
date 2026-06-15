# Technology Guide

## Blazor Server

UI events execute on the server over a SignalR circuit. This keeps business
services in C# and avoids a separate frontend API for this internal portal.

## Entity Framework Core

EF Core maps domain entities to MySQL, tracks changes, translates LINQ queries,
and versions schema changes through migrations.

## ASP.NET Identity

Identity handles password hashing, cookie authentication, lockout behavior,
roles, and security tokens. Monetra uses Admin and Support Staff role policies.

## Dependency Injection

The Web project composes interfaces and implementations. Components receive
service interfaces, and services receive the repository interface.

## Repository and Service Layers

The repository owns persistence queries. Services own workflows such as status
transitions, invoice payment recording, activity creation, and DTO mapping.
