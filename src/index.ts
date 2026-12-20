import { Embedder, EmbedOptions, EmbedProvider, EmbedResult } from './types.js';
import { providers as builtinProviders } from './services/index.js';

function parseSafeHttpUrl(urlStr: string): URL | null {
  if (typeof urlStr !== 'string' || urlStr.length === 0 || urlStr.length > 8192) {
    return null;
  }

  try {
    const parsedUrl = new URL(urlStr);
    // Security gate: only http:// and https:// URLs may ever be embedded
    // (blocks javascript:, data:, file:, ftp:, ws:).
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      return null;
    }
    return parsedUrl;
  } catch {
    return null;
  }
}

function resolveProviders(base: EmbedProvider[], options?: EmbedOptions): EmbedProvider[] {
  if (Array.isArray(options?.providers) && options.providers.length > 0) {
    return [...options.providers, ...base];
  }
  return base;
}

function embedWith(
  activeProviders: EmbedProvider[],
  urlStr: string,
  options: EmbedOptions = {}
): EmbedResult | null {
  const parsedUrl = parseSafeHttpUrl(urlStr);
  if (!parsedUrl) return null;

  const list = resolveProviders(activeProviders, options);
  for (const provider of list) {
    if (provider.match(parsedUrl)) {
      const html = provider.generate(parsedUrl, options);
      if (html) {
        return { html, provider: provider.name };
      }
    }
  }

  return null;
}

function canEmbedWith(
  activeProviders: EmbedProvider[],
  urlStr: string,
  options: EmbedOptions = {}
): boolean {
  const parsedUrl = parseSafeHttpUrl(urlStr);
  if (!parsedUrl) return false;

  const list = resolveProviders(activeProviders, options);
  for (const provider of list) {
    if (provider.match(parsedUrl)) {
      return true;
    }
  }

  return false;
}

/**
 * Iterates through static, zero-dependency URL mappings.
 * Strictly requires `http:` or `https:` URLs, validates exact host domain boundaries,
 * and emits escaped, lazy-loaded, referrer-hardened embed markup.
 */
export function embed(urlStr: string, options: EmbedOptions = {}): EmbedResult | null {
  return embedWith(builtinProviders, urlStr, options);
}

/**
 * Returns `true` if `urlStr` is a valid HTTP(S) URL matching a supported provider.
 */
export function canEmbed(urlStr: string, options: EmbedOptions = {}): boolean {
  return canEmbedWith(builtinProviders, urlStr, options);
}

/**
 * Returns the display names of all registered built-in providers.
 */
export function listProviders(): string[] {
  return builtinProviders.map((p) => p.name);
}

/**
 * Creates an isolated embedder with custom providers checked ahead of the built-in set.
 */
export function createEmbedder(customProviders: EmbedProvider[] = []): Embedder {
  const combined = [...customProviders, ...builtinProviders];
  return {
    embed: (urlStr: string, options: EmbedOptions = {}) => embedWith(combined, urlStr, options),
    canEmbed: (urlStr: string, options: EmbedOptions = {}) => canEmbedWith(combined, urlStr, options),
    listProviders: () => combined.map((p) => p.name),
  };
}

export * from './types.js';
export { escapeAttr, escapeHtml, isHost, IFRAME_PRIVACY_ATTRS } from './utils.js';
