# Jack Vink — portfolio

A personal portfolio for Jack H. Vink, working in customer service, technical
support and service coordination in Springfield, Illinois. It takes the structure and visual language
of the Lastwerk studio template and fills it with Jack's own history: fifteen
years of retail, technical support, electronics repair and service advising.

The home page opens on a white panel with a turning iridescent chrome knot,
three count-up figures and a huge uppercase headline, then stacks experience,
skills, working habits and contact panels on a pale grey canvas.

- **Home** (`/`): hero, what I bring, how I work, recent roles, systems and tools,
  a call to action.
- **Experience** (`/experience`): all eight roles since 2007 with dates,
  location, summary, responsibilities and focus tags.
- **Skills** (`/skills`): five capability areas with what each includes, plus
  everyday tools.
- **About** (`/about`): summary, numbers, how I work, education and
  certifications.
- **Contact** (`/contact`): email, phone, location, availability and the roles
  Jack is open to. The email address has a copy button for people without a
  mail app.
- **Resume** (`/resume`): a print-first version of the whole CV, and the source
  of `public/resume.pdf`.
- A 404 page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5305 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/creative_agency/index.js (Worker)
bun run typecheck
npm run resume:pdf # rebuild public/resume.pdf from /resume (needs the dev server)
```

## Edit it

- **`src/data.ts` holds every string and figure.** Start there.
  - `SITE`, `NAV`, `MENU`: name, contact details, links.
  - `HOME`, `APPROACH`: the home page copy and the four working habits.
  - `CAPABILITIES` (skills), `EXPERIENCE` (roles), `TOOLS`.
  - `ABOUT` (summary, numbers, education, certifications), `CONTACT`, `FOOTER`.
  - `RESUME.md` in the project root keeps the original resume as a reference.
- **Every image goes through one constant, `IMAGES`, in `src/data.ts`.** The
  placeholders in `public/images/` are generated, not photographs of Jack. To use
  your own, change each entry's `src` (a file in `public/images/` or any URL) and
  its `alt`. The `holo*` entries are the iridescent objects rendered by
  `<Holo kind="…">` in `src/components/Holo.tsx`; each has an SVG fallback.
- **Pages** are in `src/pages/`; routes are in `src/App.tsx` with react-router.
- **`src/worker/index.ts`** is the Cloudflare Worker: `GET /api/health` returns
  `{ ok: true }`, any other `/api/*` is a JSON 404, everything else falls through
  to the built assets.

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `canvas`, `card`, `soft`, `line`, `line-strong`, `ink`, `ink-2`, `muted`, `faint` (decoration only), `night`, `night-2`, `night-muted`, `violet`, `violet-deep`, `violet-soft`, `violet-light`, `pink`, `cyan`, `success`, `danger`, `scrim` |
| Type | `--font-sans` Inter Tight; utilities `display` (big uppercase) and `caps` (12px captions) |
| Radius | `xs` 10px, `control` 16px, `card-sm` 22px, `card` 30px; pills use `rounded-full` + `.round` |
| Shadow | `card`, `float`, `violet`, `focus` |
| Motion | `--duration-fast/base/slow/hero`, `--ease-out-soft`, `--ease-in-out-soft`; keyframes `spin-slow`, `float`, `marquee`, `shimmer` |
| State variants | `hov:`, `prs:`, `fv:` and `group-hov:` match the real hover, active and focus-visible states |

The site is light only. With `prefers-reduced-motion`, the knot stops turning,
the objects stop floating and figures show their final value; fades remain.

### Components (`src/components/`)

| File | Components |
| --- | --- |
| `Button.tsx` | `Button` / `ButtonLink` (solid, violet, outline, ghost, light; sm/md/lg; loading), `IconButton` |
| `Field.tsx` | `Field` + `Input` / `Select` / `Textarea`, `Checkbox`, `ChoiceGroup`, `FormMessage` |
| `Bits.tsx` | `ArrowLink`, `Logo`, `Reveal`, `Photo`, `CountUp`, `Stat`, `Title`, `Badge`, `Chip`, `EmptyState`, `Avatar` |
| `Card.tsx` | `Card` (white, soft, violet, night) |
| `Content.tsx` | `Marquee`, `TestimonialSlider`, `Accordion`, `Stepper` |
| `Overlay.tsx` | `Modal`, `Drawer`, `useFocusTrap`, `ToastProvider` / `useToast` |
| `Nav.tsx` | `Nav` (header row and site menu), `PageHero` |
| `ExperienceRow.tsx` | One role: dates and place, title, employer, summary, highlights, tags |
| Others | `Holo`, `CapabilityCard`, `Footer` |

## Android app

`android/` is a small native wrapper: one `WebView` activity that opens
`https://jkvk217.github.io/portfolio-/` over the network and keeps site links
inside the app (`mailto:`, `tel:` and other schemes go to the rest of the phone).
The launcher icon is the portrait in `public/images/jack.webp`, rasterised into
`res/mipmap-*` (adaptive on Android 8+). It needs the Android SDK and a JDK 17+
(Android Studio's bundled JBR is fine):

```sh
cd android && ./gradlew assembleRelease         # app/build/outputs/apk/release/
```

The URL lives in `MainActivity.START_URL`.

Release builds are signed with the key described by `android/keystore.properties`
(`storeFile`, `storePassword`, `keyAlias`, `keyPassword`). That file and the
keystore in `android/keystore/` are git-ignored: keep a copy of both somewhere
safe, because an installed app can only be updated by an APK signed with the same
key. Without the properties file the build still runs, but produces an unsigned
APK.

Set `JAVA_HOME` to a JDK 17+ and `ANDROID_HOME` to your SDK if the wrapper cannot
find them. The signed APK installs on any phone running Android 7.0 or newer.

## CV, sharing and search

- `public/resume.pdf` is generated, not hand-made: run the dev server, then
  `npm run resume:pdf`, and it prints `/resume` through headless Edge into that
  file. Regenerate it whenever the content in `src/data.ts` changes. The
  Experience page links to it, and `@media print` in `src/styles.css` also makes
  any page print cleanly (no header, footer, artwork or colour).
- `public/images/og-card.png` is the 1200×630 link-preview card used by the
  Open Graph and Twitter tags in `index.html`, alongside a JSON-LD `Person`
  block and a canonical URL.
- `public/robots.txt` and `public/sitemap.xml` list only the site root on
  purpose: GitHub Pages answers deep routes with a 404 status and the SPA shell,
  so `/about`, `/skills`, `/experience` and `/contact` cannot be advertised to
  crawlers without hash routing or prerendering.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool from this directory.
