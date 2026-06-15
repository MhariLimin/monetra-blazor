# Architecture Notes

## Stack

- Frontend: React 18, TypeScript, Vite, Tailwind CSS.
- Routing: React Router.
- Backend services: Supabase Auth and Postgres.
- Charts and icons: Recharts and Lucide React.

## Layout

- `src/App.tsx`: router and route protection.
- `src/context/AuthContext.tsx`: Supabase session lifecycle and auth actions.
- `src/pages/`: dashboard and business screens.
- `src/components/`: shared layout, modal, cards, badges, and navigation.
- `src/data/dummy.ts`: current prototype data and domain types.
- `src/lib/supabase.ts`: Supabase browser client.
- `supabase/migrations/`: database schema and RLS policies.

## Data Model

Customers own subscriptions and invoices. Activities provide an audit-style
feed. Every table has a `user_id` intended to match the authenticated owner.

## Data Flow

Authentication already uses Supabase. Business data still comes from local
dummy arrays; future work should centralize Supabase queries and domain types
instead of embedding database calls throughout page components.
