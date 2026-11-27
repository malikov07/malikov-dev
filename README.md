# it-network.uz

The IT-Network site for taking website, Telegram bot and automation work.
Clients describe what they want to an AI assistant in plain language; it turns
the conversation into a structured brief and files it. You accept or reject
each one from an admin panel, with a comment.

The pitch on the site is **you pay after you see the finished project**.

---

## Running it

```bash
npm install
cp .env.example .env      # then edit it — DATABASE_URL is required
npm run db:push           # applies the schema to that database
npm run dev               # http://localhost:3000
```

`DATABASE_URL` must point at a Postgres database — there is no local-file
fallback. Use a local Postgres or any throwaway one, but never the production
database: `db:push` changes schemas in place.

Optional demo data so the admin panel isn't empty:

```bash
npm run db:seed
```

The admin panel is at **/admin**, behind `ADMIN_PASSWORD` from `.env`. The
example file ships a placeholder; production runs a real one.

---

## The AI assistant

The intake chat works with **Gemini, OpenAI or Anthropic**. Put a key in `.env`
and it's picked up automatically:

```env
GEMINI_API_KEY="..."      # tried first  (has a free tier)
OPENAI_API_KEY="..."      # tried second
ANTHROPIC_API_KEY="..."   # tried third
```

Force one with `AI_PROVIDER=openai`, or change the model with `AI_MODEL`.

**With no key at all, the chat still works.** It falls back to a scripted
interviewer that asks the same questions in a fixed order and produces the same
brief — just without adapting to what the client says. The same fallback catches
provider outages mid-conversation, so a client is never left staring at a broken
chat. Add a key when you're ready; nothing else changes.

The assistant is instructed to never use technical words, ask one question at a
time, and answer in whatever language the client writes in.

---

## Languages

The site ships in **English, Russian and Uzbek**, on real URLs:

```
/en   /ru   /uz
```

A bare `/` redirects to the visitor's language — their previous choice
(cookie) first, then their browser's `Accept-Language`, then English. The
switcher sits in the top-right of the nav. Each page declares `hreflang` for
the other two, so the three don't compete as duplicates in search.

Everything the client sees is translated, including the intake chat, the ten
design style names and the scripted fallback questions. The AI is told which
language the client is browsing in, and switches if they write in another one.

**To edit copy or add a language:**

- `src/lib/i18n/dictionaries/en.ts` is the reference. It is plain TypeScript, so
  adding a key there makes the compiler demand a translation in `ru.ts` and
  `uz.ts` — translations can't silently go missing.
- `src/lib/i18n/styles.ts` holds the design style names.
- `src/lib/ai/fallback.ts` holds the no-API-key chat questions.
- A fourth language means adding it to `LOCALES` in `src/lib/i18n/config.ts`
  plus one new dictionary file.

The admin panel stays in English — it's an internal tool, not a client surface.

---

## How a request flows

1. Client clicks **Request a project** and picks a category — Website, Telegram
   Bot, or Something else. Mobile App is visible but disabled, marked *Soon*.
2. The chat opens. The assistant asks about the idea, shows the ten design
   styles as real previews to pick from, then collects the details.
3. It asks for name, contact (Telegram / phone / email) and when they're free to
   talk — "anytime" is one tap.
4. It asks about budget, with **"I don't know"** as a first-class answer. That's
   stored as `budgetUnknown`, never as a budget of zero.
5. It reads the whole brief back. Once confirmed, the request is saved and the
   client gets a reference like `ITN-7K2Q`.
6. You see it in `/admin` and **Accept** or **Reject** with a comment, then move
   it to *In progress* and *Done* as you work.

Every status change is recorded in a history log. Admin notes on each request
are private and never leave the panel.

Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` to get a Telegram message each
time a request arrives.

---

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Typography | Unbounded (headlines) and Manrope (body), both with Cyrillic; accent words take a mint-to-blue gradient (`.prism-text`) rather than a second typeface |
| Animation | Motion (Framer Motion), Lenis for eased wheel scrolling |
| 3D | three.js via React Three Fiber + drei, plus hand-written GLSL |
| Database | Prisma 7 + Postgres, via the node-postgres driver adapter |
| AI | Gemini / OpenAI / Anthropic, via a small provider layer |
| i18n | Locale-routed, no library |

### The page: one aurora, top to bottom

Every chapter is dark and transparent (`data-tone="dark"`), so the fixed 3D
aurora the hero opens on runs behind the whole page — there are no white
"paper" sections.

| Chapter | What it does on scroll |
|---|---|
| Hero | Pinned for ~3 screens. The UI on a 3D phone and browser floats off the screens ("you describe it"), snaps back ("I build it"), and lights up with an order notification ("you see it working"); then the pair recedes into the aurora. |
| Manifesto | One statement, lit word by word as it is read. |
| Services | Text scrolls on the left; a coloured tile stays pinned on the right and changes scene. |
| Ticker | Crossing bands of the kinds of work. |
| Work | Pinned horizontal gallery of **real projects** — each tile opens its page under `/projects`. |
| Styles | The ten design styles on a draggable 3D carousel. |
| Process | Heading pinned; each step's numeral fills with the gradient as it arrives. |
| FAQ | — |
| Call to action, footer | The finished phone and browser return above the last call to action. |

Scroll-scrubbed values use `useScrub` (`src/components/ui/useScrub.ts`) rather
than `useTransform(progress, input, output)`: Motion hands scroll-linked opacity
and filter to the browser's scroll timeline when it can, and on that path it
ignores the input range.

### The background

`src/components/three/` is one fixed WebGL canvas behind the whole page:

- **an aurora** — a domain-warped noise shader (`aurora.ts`), drawn inside the
  3D scene so the glass has something to refract;
- **the devices** (`Device.tsx`) — a phone running a Telegram shop bot in front
  of a browser showing a website. Each screen is a canvas texture with faint
  dashed slots; the chat bubbles, product card, hero image, button and cards are
  separate 3D tiles sitting in those slots, which is what lets them float off
  and snap back. Two glass shapes float around them, sharing one render pass.
  All shapes and colours, no words, so nothing in it needs translating;
- **dust** — points at several depths that drift at different speeds as the
  page scrolls.

In the hero, the devices' position and size, how far apart the UI is, and how
they recede at the end all come from the hero's scroll progress (`heroPlace`, `explodeAt`,
`glowAt` and `diveAt` in `story.ts`,
keyed to the same scroll windows as the scene text in `Hero.tsx` — change them
together). Elsewhere it fits itself to any element marked `data-three-anchor`
(`data-three-scale` grows or shrinks it), which is how it returns at the end.

It degrades on its own: three.js loads after the page is interactive, with a
static gradient in its place until the first frame is drawn. Phones and
low-core machines get a lighter tier (fewer particles, smaller glass buffer),
the resolution steps down if frames run long, reduced-motion draws still
frames only (and turns off the eased scrolling), and a lost context or missing
WebGL leaves the gradient.

### The database

Postgres, reached through Prisma's node-postgres driver adapter. It started as
SQLite, which did not survive the first host — that one discarded its filesystem
between requests, so the file was recreated empty and every request filed since
the previous deploy disappeared, with the site still looking healthy.

Nothing in the schema is Postgres-specific: list fields are stored as JSON
strings, so they are portable as-is. See `DEPLOY.md` for how the deployed
database is set up, backed up and restored.

---

## Editing content

Almost everything a non-developer would want to change lives in a few files:

- **`src/lib/i18n/dictionaries/`** — all site copy, in all three languages.
- **`src/lib/catalog.ts`** — the project categories and the ten design styles'
  preview colours. Add or remove a style here and it updates the chat, the
  homepage carousel and the admin panel at once.
- **`src/lib/ai/prompt.ts`** — how the assistant behaves: its tone, the order it
  asks things in, and what it must never say.
- **`src/components/request/ChatWidgets.tsx`** — the suggested budget bands.

Landing page sections are separate components in `src/components/site/`;
portfolio content is in `src/lib/projects.ts` (see below).

### Tuning the look

The page uses the three `--color-prism-*` tokens (mint, electric blue, coral);
the 3D scene repeats those as constants in `story.ts` and `aurora.ts`, so change all three places together. The glass look is the
`MeshTransmissionMaterial` props in `Device.tsx`; the quality tiers are in
`detectTier()` in `story.ts`. The product scenes on the tiles are in
`src/components/site/Scenes.tsx`.

### The portfolio

`/[locale]/projects` lists finished projects, and each has its own page at
`/[locale]/projects/<slug>`. The content lives in **`src/lib/projects.ts`** —
every text field holds en/ru/uz side by side — and the screenshots in
**`public/projects/`**. `FEATURED` in the same file picks the six shown in the
homepage gallery.

Everything there is a claim about real work, so keep it factual: screenshots
come from the live sites (or the project's own files), and figures that drift
carry an `asOf` date. A project without screens can use a drawn cover
(`scene`, see `ProjectCover.tsx`), as the dormitory bot does.

"Order something similar" on a project page opens the intake chat with that
project as the reference, so both the assistant and the final brief know what
"like this" means.

---

## Scripts

```bash
npm run dev         # dev server
npm run build       # production build
npm run start       # serve the build
npm run typecheck   # tsc --noEmit
npm run db:push     # apply schema to the database
npm run db:studio   # browse the database
npm run db:seed     # insert demo requests
```

---

## Before deploying

- [ ] Change `ADMIN_PASSWORD`
- [ ] Set `ADMIN_SESSION_SECRET` to a random string —
      `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
      (the app refuses to start without it in production)
- [ ] Add an AI key
- [ ] Move to Postgres if the host has no persistent disk
- [ ] Set `NEXT_PUBLIC_SITE_URL` if the site is not on `https://it-network.uz`
      (it is read at **build** time — see `DEPLOY.md`)
