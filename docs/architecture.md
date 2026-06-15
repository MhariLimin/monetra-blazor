# Architecture

Monetra follows a pragmatic Clean Architecture split.

## Domain

Contains entities and enums only. It defines the business vocabulary and has no
framework dependencies.

## Application

Contains DTOs, repository/service interfaces, and use-case services. Services
coordinate validation, lifecycle changes, activity recording, and mapping.

## Infrastructure

Implements persistence and identity. `MonetraDbContext` maps the model to MySQL,
`MonetraRepository` implements application queries, and migrations version the
schema.

## Web

Hosts Blazor components and the composition root. Components depend on
application interfaces and never use `DbContext` directly.

## Request Flow

`Razor component -> application service -> repository -> EF Core -> MySQL`
