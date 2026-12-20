export interface EmbedOptions {
  /** Map of additional query parameters added to the iframe or fetch request. */
  params?: Record<string, string | number>;
  /** Optional class name to attach to the wrapper div, iframe, or blockquote. */
  className?: string;
  /** Enable enhanced privacy mode (`youtube-nocookie.com`, Vimeo `dnt=1`, X `data-dnt="true"`). */
  privacyMode?: boolean;
  /** Optional custom providers checked before built-in providers for this call. */
  providers?: EmbedProvider[];
  [key: string]: any;
}

export interface EmbedResult {
  /** The fully constructed HTML string ready to dynamically inject or string parse. */
  html: string;
  /** Display name of the matched provider (e.g. `"YouTube"`, `"Figma"`). */
  provider: string;
}

export interface Embedder {
  embed: (urlStr: string, options?: EmbedOptions) => EmbedResult | null;
  canEmbed: (urlStr: string, options?: EmbedOptions) => boolean;
  listProviders: () => string[];
}

export interface EmbedProvider {
  name: string;
  /**
   * Determine whether a URL belongs to this provider.
   */
  match: (url: URL) => boolean;
  /**
   * Generate the static HTML for this provider based on the matched URL.
   */
  generate: (url: URL, options?: EmbedOptions) => string | null;
}
