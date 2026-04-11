<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# My Components — project reference

## Purpose

This app is a **reusable component kit**: Sign In / Sign Up flows, `FormFieldControl`, `UserMenu`, `AuthButtons`, and similar patterns to copy into other products.

## Stack (pin to these versions in `package.json`)

- Next.js 16.2.3, React 19.2.4, TypeScript 5
- Zod 4.3.6, react-hook-form 7.72.1, @hookform/resolvers 5.2.2
- ESLint 9, Prettier 3.8.2
- better-auth 1.6.2, Prisma 7.7.0
- **UploadThing** `uploadthing` 7.7.4, `@uploadthing/react` 7.3.3 (see `package.json` ranges)
- lucide-react 1.8.0, next-themes 0.4.6
- shadcn 4.2.0, Tailwind CSS 4

## Conventions

- **UI:** Prefer **shadcn** primitives under `components/ui/` (see `components.json`). Add new pieces via the shadcn CLI when possible.
- **Forms:** Use **Zod** + **react-hook-form** + **@hookform/resolvers** (e.g. `zodResolver`) for every form.
- **Auth:** Integrate with Better Auth via `lib/auth.ts`, `lib/auth-client.ts`, and `app/api/auth/[...all]/route.ts`.
- **File uploads:** Use UploadThing — router in `app/api/uploadthing/core.ts`, route in `app/api/uploadthing/route.ts`, client helpers in `utils/uploadthing.ts` (env keys in `.env`).

## Assets

- Illustrations and images live under **`public/assets/images/`** (e.g. `hero-image.png`).
- Favor **transparent backgrounds** where appropriate; ensure assets read well in **light and dark** mode and match the **teal** theme (`app/globals.css`, `baseColor` in `components.json`).

## Landing page shape

Home should include: **navbar** → **hero** (copy left, hero image right) → **features** (3–4 highlights) → **latest blog posts** (3–4) → **CTA** → **contact** → **footer**. The blog and kit catalog read from **PostgreSQL** when seeded (`npx prisma db seed`); if the DB is empty or unreachable, they fall back to `STATIC_KIT_CATEGORIES` and `STATIC_BLOG_POSTS` in `lib/content/`.

## Admin (`/admin`)

- Dashboard, **Kit components** CRUD, and **Blog** CRUD under `app/(admin)/admin/`. Server actions live in `lib/admin/*-actions.ts`; access control in `lib/admin/require-admin.ts`.
- **Who can access:** users with `user.role === "admin"` (Better Auth `additionalFields` + Prisma `user.role`) **or** an email listed in the `ADMIN_EMAILS` env var (comma-separated, case-insensitive).
- Promote a user in SQL: `UPDATE "user" SET role = 'admin' WHERE email = 'you@example.com';`

## Visual direction

**Modern** but **not generic “template” UI** — intentional typography, spacing, and layout. Color system: **shadcn teal**.
