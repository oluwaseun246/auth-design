# Mailora Auth

Sign in, sign up and password reset screens for **Mailora**, an email workflow app. Built with SvelteKit, Svelte 5 and TypeScript.

**🔗 Live demo: [mailora-auth.netlify.app](https://mailora-auth.netlify.app/login)**

## Pages

| Page            | Live                                                                            | What it does                                                                                  |
| --------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Sign in         | [/login](https://mailora-auth.netlify.app/login)                                | Email and password, "keep me signed in", social sign-in, auto-playing product slider          |
| Sign up         | [/signup](https://mailora-auth.netlify.app/signup)                              | Two steps: email first, then name and password (with a strength meter) and terms              |
| Forgot password | [/forgot-password](https://mailora-auth.netlify.app/forgot-password)            | Request a one-time code by email, with a resend cooldown                                      |

Any other URL redirects to sign in.

## Features

- **Social sign-in** with Google, Microsoft, Apple and Yahoo. On sign in, each icon expands to show its name on hover.
- **Form validation** with inline error messages that slide in under the field.
- **Animation throughout:** staggered page entrances, cross-fades between pages (View Transitions), floating illustrations and button micro-interactions. All of it respects the system "reduce motion" setting.
- **Fits the screen:** every page is exactly one viewport tall on any device. Spacing scales with screen height, and only the form scrolls on very small screens.
- **Responsive:** split layout on desktop, form-only on tablets and phones.
- **Accessible:** labelled inputs, `aria-invalid` errors, keyboard focus styles, and a show/hide password toggle.

## Tech stack

- [SvelteKit](https://svelte.dev/docs/kit) and [Svelte 5](https://svelte.dev) (runes)
- TypeScript
- Plain CSS with custom properties (no UI framework)
- [Iconify](https://iconify.design) for brand icons
- [Bun](https://bun.sh) as the package manager
- Deployed on [Netlify](https://www.netlify.com)

## Getting started

```sh
git clone https://github.com/oluwaseun246/auth-design.git
cd auth-design
bun install
bun run dev
```

Then open http://localhost:5173.

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `bun run dev`     | Start the dev server                 |
| `bun run build`   | Build for production                 |
| `bun run preview` | Preview the production build         |
| `bun run check`   | Type-check the project               |

## Project structure

```
src/
├── app.css                    # Colors, shared form styles and animations
├── lib/
│   ├── brand.ts               # App and company name, used everywhere
│   ├── validation.ts          # Email and password-strength checks
│   ├── assets/                # Logo, illustrations and backgrounds (SVG)
│   └── components/            # AuthShell, PromoPanel, TextField, PasswordField, SocialButtons, Logo
└── routes/
    ├── (card)/                # Pages that share the header, footer and card layout
    │   ├── login/
    │   └── forgot-password/
    ├── signup/                # Full-screen split layout
    └── [...rest]/             # Redirects unknown URLs to /login
```

To rename the product, change `APP_NAME` in `src/lib/brand.ts`.

## Status

This is a front-end design project. The forms validate input but aren't connected to a backend yet, so no accounts are created, and the social buttons don't sign anyone in. Each place a real request belongs is marked with a `TODO` in the code.
