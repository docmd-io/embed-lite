<div align="center">

  <h1>embed-lite</h1>

  <p>
    <b>Zero-dependency static URL-to-HTML embed parser for Markdown engines and browsers.</b><br/>
    Converts media, design, code, and social URLs into clean, privacy-hardened embed markup with zero network requests.
  </p>

  <p>
    <a href="https://www.npmjs.com/package/embed-lite"><img src="https://img.shields.io/npm/v/embed-lite.svg?style=flat-square&color=CB3837" alt="npm version"></a>
    <a href="https://www.npmjs.com/package/embed-lite?activeTab=versions"><img src="https://img.shields.io/npm/dm/embed-lite.svg?style=flat-square&color=38bd24" alt="monthly downloads"></a>
    <a href="https://github.com/docmd-io/embed-lite"><img src="https://img.shields.io/github/stars/docmd-io/embed-lite?style=flat-square&logo=github" alt="GitHub stars"></a>
    <a href="https://github.com/docmd-io/embed-lite/blob/main/LICENSE"><img src="https://img.shields.io/github/license/docmd-io/embed-lite.svg?style=flat-square&color=A31F34" alt="MIT licence"></a>
  </p>

  <p><b>
    <a href="https://docs.docmd.io/embed-lite/">Documentation</a> &nbsp;•&nbsp;
    <a href="https://embed.mgks.dev">Web App</a> &nbsp;•&nbsp;
    <a href="https://www.npmjs.com/package/embed-lite">npm</a> &nbsp;•&nbsp;
    <a href="https://github.com/docmd-io/embed-lite/issues">Issues</a>
  </b></p>

</div>

## Why embed-lite

Traditional oEmbed resolvers make slow, rate-limited network calls at build or render time. `embed-lite` parses URLs statically in microseconds using strict host boundary matching and allowlisted identifier extraction, making it safe for static site generators, documentation compilers, CMS editors, and client-side apps.

* **Zero network requests:** Resolves embed URLs synchronously with no external API keys, rate limits, or build-time latency.
* **Security-first parsing:** Strictly allows `http:` and `https:` protocols, enforces exact domain boundaries to prevent host spoofing, escapes all attribute values, and applies sandbox attributes where required.
* **Privacy & Core Web Vitals defaults:** Emits `loading="lazy"`, `referrerpolicy="strict-origin-when-cross-origin"`, and optional `privacyMode` (`youtube-nocookie.com`, Vimeo `dnt=1`, X `data-dnt="true"`).
* **Universal & extensible:** Ships ESM, TypeScript declarations, and minified browser CDN bundles with zero runtime dependencies, plus custom provider support via `createEmbedder()`.

## Installation

```bash
npm install embed-lite
```

Or load directly in the browser via CDN:

```html
<script src="https://cdn.jsdelivr.net/npm/embed-lite/dist/embed-lite.global.min.js"></script>
<script>
  const res = embedLite.embed('https://www.youtube.com/watch?v=dQw4w9WgXcQ', {
    privacyMode: true,
    className: 'media-embed'
  });
  if (res) {
    document.getElementById('slot').innerHTML = res.html;
  }
</script>
```

## Quick Start

```ts
import { embed, canEmbed, listProviders } from 'embed-lite';

const url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

if (canEmbed(url)) {
  const result = embed(url, {
    className: 'media-embed',
    privacyMode: true,
    params: { start: 30 }
  });

  if (result) {
    console.log(result.provider); // "YouTube"
    console.log(result.html);     // <iframe class="media-embed" src="https://www.youtube-nocookie.com/embed/..." ...>
  }
}

console.log(listProviders()); // 22 built-in providers
```

### Custom Providers

Extend `embed-lite` with internal or domain-specific embed handlers using the same built-in security helpers (`isHost`, `escapeAttr`, `IFRAME_PRIVACY_ATTRS`):

```ts
import { createEmbedder, isHost, escapeAttr, IFRAME_PRIVACY_ATTRS } from 'embed-lite';

const custom = createEmbedder([
  {
    name: 'Acme Video',
    match: (url) => isHost(url, 'video.acme.example'),
    generate: (url, opts) => {
      const id = url.pathname.replace(/^\/+/, '');
      if (!/^[a-z0-9_-]+$/i.test(id)) return null;
      const cls = opts?.className ? ` class="${escapeAttr(opts.className)}"` : '';
      return `<iframe${cls} src="https://video.acme.example/embed/${id}" ${IFRAME_PRIVACY_ATTRS}></iframe>`;
    }
  }
]);

const result = custom.embed('https://video.acme.example/launch-demo');
```

## Built-in Services (22)

| Category | Supported Services |
| :--- | :--- |
| **Video** | YouTube (including Shorts & `youtu.be`), Vimeo, Loom, Wistia, Dailymotion, Bilibili, Streamable, TikTok, Giphy |
| **Audio** | Spotify, Apple Music, SoundCloud |
| **Developer & Design** | GitHub Gist, CodePen, Figma, Google Drive, Google Maps |
| **Social** | X / Twitter, Instagram, Facebook, LinkedIn, Reddit |

**[Read the full embed-lite documentation →](https://docs.docmd.io/embed-lite/)**

## Sponsoring & Official Integrations

`embed-lite` powers static embeds across [docmd](https://github.com/docmd-io/docmd) documentation sites and standalone web apps. If your platform offers an embeddable player, widget, or interactive viewer and you would like first-class built-in support and maintenance in `embed-lite`, consider [sponsoring docmd-io](https://github.com/sponsors/docmd-io) or opening an integration request.

## Ecosystem

`embed-lite` is an independent library maintained within the [docmd](https://github.com/docmd-io/docmd) ecosystem.

## Licence

MIT Licence. See [LICENSE](https://github.com/docmd-io/embed-lite/blob/main/LICENSE) for details.
