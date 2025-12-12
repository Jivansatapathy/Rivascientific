/* -------------------------------------------------------------------------- */
/* 🧱 BASE WORDPRESS TYPES                                                    */
/* -------------------------------------------------------------------------- */

/** ✅ WordPress Media Object */
export interface WPMediaItem {
  id: number;
  source_url: string;
  media_details?: {
    width?: number;
    height?: number;
    file?: string;
    sizes?: Record<
      string,
      {
        source_url: string;
        width?: number;
        height?: number;
      }
    >;
  };
}

/** ✅ WordPress Term Object (categories, tags, etc.) */
export interface WPTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy?: string;
}

/** ✅ WordPress Embedded Object */
export interface WPEmbedded {
  "wp:featuredmedia"?: WPMediaItem[];
  "wp:term"?: WPTerm[][];
}

/** ✅ Generic ACF Field Record */
export type ACFFields = Record<string, unknown>;

/** ✅ Standard WordPress Post Object */
export interface WPPost {
  id: number;
  slug: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  acf?: ACFFields;
  _embedded?: WPEmbedded;
}

/* -------------------------------------------------------------------------- */
/* 🧭 GAMIFICATION MENU TYPES                                                */
/* -------------------------------------------------------------------------- */

export interface GamificationMenuItem {
  title: string;
  icon: string;
  link: string;
}
