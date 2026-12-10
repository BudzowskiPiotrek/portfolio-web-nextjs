# piobudev · Portfolio & HabityFit

Personal portfolio of **Piotrek Budzowski (piobudev)**, a .NET developer based in Málaga. The site brings together my CV, a video development log and a close look at **HabityFit**, my offline-first strength training app for Android.

The interface is in Spanish and is built as a static export with Next.js.

## Sections

| Route | Content |
|---|---|
| `/cv` | CV, experience and professional links loaded from the portfolio API |
| `/habityfit` | HabityFit case study: features, screenshots, offline-first approach and AI-assisted maintenance workflow |
| `/dotnet` | Video development log about the .NET backend |
| `/docker` | Video development log about infrastructure and deployment |
| `/nextjs` | Video development log about building this website |
| `/login` | JWT authentication |
| `/profile` | Protected private area |

## Tech stack

- **Next.js 16** with the App Router and static export
- **React 19** and **TypeScript**
- **Tailwind CSS 4** with light, dark and system themes
- **ESLint 9** with the Next.js configuration

No charting or animation libraries are used: the UI is built with React, CSS and Tailwind utilities.

## Architecture

The project follows a feature-based structure:

```text
src/
├── app/          # Routes and layouts (public and private groups)
├── features/     # Auth, CV, HabityFit and video features
├── providers/    # Application-wide providers
├── shared/       # Reusable components, theme, sidebar, config and utilities
└── shells/       # Public and private application shells
```

Content strategy:

- CV and video content are loaded at runtime from the portfolio API.
- HabityFit content lives in a typed local content file.
- The theme preference is persisted and applied before rendering to avoid flashes.

## Getting started

```bash
npm install
```

Create a `.env.local` file with the portfolio API URL:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Then start the development server:

```bash
npm run dev
```

Open <http://localhost:3000>.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with webpack polling |
| `npm run build` | Generate the static site in `out/` |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |

Because the project uses `output: "export"`, the production build is a set of static files in `out/`. It can be served by any static hosting provider.

## Related repositories

| Repository | Description |
|---|---|
| [habityfit-api-dotnet](https://github.com/BudzowskiPiotrek/habityfit-api-dotnet) | .NET API for HabityFit |
| [habityfit-android-compose](https://github.com/BudzowskiPiotrek/habityfit-android-compose) | Android app built with Jetpack Compose |
