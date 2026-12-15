# Nithish Manickam | Bioinformatician & Data Scientist

This is the React portfolio based on the reference project you supplied and received permission to use. It retains the reference’s animated landing screen, profile section, project and certificate tabs, project detail pages, comments, contact form, login page, and admin dashboard. The About section includes a full-width experience and education layout, the Publications section links to the journal article, and the CV button downloads the supplied resume PDF. Profile text, links, project summaries, and the portrait have been personalized for Nithish Manickam.

## Run locally

1. Install Node.js and run `npm ci`.
2. Copy `.env.example` to `.env.local`.
3. Run `npm run dev` and open the local Vite URL.

Without a Supabase project, the portfolio still shows resume-based project and course details and saves guestbook comments in the current browser only. Admin login, shared comments, uploads, and changes shared across visitors require Supabase.

## Connect Supabase

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) once in its SQL Editor.
3. Put the project URL and anon/publishable key in `.env.local` for local development.
4. For GitHub Pages builds, add repository Actions secrets named `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
5. Create your admin user through Supabase Auth and grant that user the `admin` role in `public.profiles`.

The anon key is intended for browser use only when row-level security is enabled. Never put a service-role key in the site or repository.

## Publish on GitHub Pages

The workflow in `.github/workflows/pages.yml` builds the Vite app and deploys it to GitHub Pages when changes reach `main`. The repository is `nith2003m/nith2003.space`. Select **Settings → Pages → GitHub Actions** if Pages is not already enabled. Add the Supabase Actions secrets after creating the Supabase project.

The `nithish.space` DNS records are not changed by this project. After the site is reviewed and published, configure the custom domain in GitHub Pages, then point Hostinger DNS at the GitHub Pages records and enable HTTPS. Keep existing email and verification records.

## Contact form

The contact form uses FormSubmit to deliver messages to the email in the form endpoint. FormSubmit may send a one-time verification email the first time the form is used.

