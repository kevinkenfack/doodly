<div align="center">

<img src="app/icon.svg" width="72" alt="Doodly logo" />

# Doodly

**242,049,024 unique faces, one for every name.**<br/>
Free, open source avatars for your apps.

**A self-hostable avatar generator for apps.**

<img src="docs/media/faces/nora.svg" width="64" alt="" />
<img src="docs/media/faces/kai.svg" width="64" alt="" />
<img src="docs/media/faces/amir.svg" width="64" alt="" />
<img src="docs/media/faces/cleo.svg" width="64" alt="" />
<img src="docs/media/faces/sam.svg" width="64" alt="" />
<img src="docs/media/faces/priya.svg" width="64" alt="" />
<img src="docs/media/faces/leo.svg" width="64" alt="" />
<img src="docs/media/faces/yuki.svg" width="64" alt="" />

<br/><br/>



</div>

---

## Why Doodly

- **Same name, same face.** A name or ID always gives the same avatar. Nothing to store.
- **Two hand-drawn styles.** **Folks** are color portraits. **Ink** are black ink portraits on colored paper.
- **One renderer everywhere.** The site, the HTTP API, the JS library and the MCP server all draw the same face.
- **Fully local.** No external services, no tracking. MIT licensed.

## Quick start

Needs Node.js 22.18 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 and type a name.

| Page | What it does |
| --- | --- |
| `/` | Type a name, see its face |
| `/gallery` | Browse variations of a name |
| `/playground` | Tweak hair, glasses, colors, motion and export |
| `/showcase` | Avatars in real UI: chat, dashboards, profiles, teams |
| `/styles` | Both styles, their options and license |
| `/docs` | API parameters, code samples and MCP setup |

## Use it in HTML

```html
<img src="http://localhost:3000/api/v1/folk/svg?seed=Nora" width="64" height="64" alt="Nora" />
```

<img src="http://localhost:3000/api/v1/folk/svg?seed=Nora" width="48" alt="Nora" /> <img src="http://localhost:3000/api/v1/ink/svg?seed=Nora" width="48" alt="Nora in Ink" /> ← that line, live, for `Nora` in both styles.

```
/api/v1/{style}/{format}?seed=...
```

| Param | Values |
| --- | --- |
| `style` | `folk`, `ink` |
| `format` | `svg`, `png`, `json` |
| `seed` | any name or ID |
| `gender` | `feminine`, `masculine` (leave out for any) |
| `shape` | `circle`, `rounded`, `square` |
| traits | for example `hair=bun`, `glasses=round` (full list at `/api/styles`) |

SVGs can animate and respect reduced motion. Add `download=1` to download the file.

Faces are frozen per version: a name that gives a face today gives the same face forever on `/api/v1`. A test (`tests/faces.test.mjs`) checks this on every change.

> Tip: use an opaque ID (like a user ID) as the seed instead of an email address.

## Use it in JavaScript

```sh
npm run library   # builds public/doodly-avatars-1.0.0.tgz
```

```js
import { createAvatar } from "doodly-avatars";

const svg = createAvatar({ style: "folk", seed: "Nora", traits: { glasses: "round" } });
```

## Use it from your AI assistant (MCP)

Point your client at the hosted endpoint (or your own copy):

```toml
[mcp_servers.doodly]
url = "http://localhost:3000/api/mcp"
```

Or run it over stdio, without the web app:

```json
{
  "mcpServers": {
    "doodly": { "command": "node", "args": ["/absolute/path/to/Doodly/server/mcp.mjs"] }
  }
}
```

| Tool | Does |
| --- | --- |
| `list_styles` | Lists styles with previews and licenses |
| `get_style_options` | Lists the traits a style supports |
| `build_avatar_url` | Builds an image URL for a seed |
| `generate_avatar` | Returns one SVG or PNG |
| `generate_avatar_set` | Returns up to 12 SVGs at once |

> The `/api/mcp` endpoint has no auth. Add rate limiting before you expose it publicly.

## Development

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

The artwork lives in `lib/illustrations.ts`, and rendering starts in `lib/generate.ts`. Run `npm run library` after changing the renderer.

## License

MIT. The original Folks and Ink artwork is credited to mdanassaif. See [LICENSE](LICENSE).

<div align="center"><sub>If Doodly made you smile, a ⭐ helps a lot.</sub></div>
