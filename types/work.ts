export interface WorkMetric {
  /** e.g. "+38%", "2.4M". */
  value: string;
  label: string;
}

export type DeviceType = "desktop" | "tablet" | "mobile";

export interface WorkCovers {
  desktop?: string;
  mobile?: string;
  tablet?: string;
  left?: string;
  right?: string;
}

/** Frontmatter contract for content/work/*.mdx. Source of truth. */
export interface WorkFrontmatter {
  title: string;
  description: string;
  /** Legacy single cover — prefer `covers`. Used as fallback for desktop. */
  cover?: string;
  tags: string[];
  metrics: WorkMetric[];
  /** Display order on listing pages (lower = earlier). */
  order?: number;
  featured?: boolean;
  /** Brand lockup image for the work listing rows. */
  logo?: string;
  /** Per-device cover images. Drives which device mock(s) render in WorkShowcase. */
  covers?: WorkCovers;
  /** Hero slider screens shown as flat framed images (no device chrome). When set, replaces the laptop/browser mock slides. */
  gallery?: string[];
  /** Brand accent color; tints the showcase card's wash and glow. */
  accent?: string;
  /** Full-bleed banner fill on the work listing (defaults to accent). */
  banner?: string;
  /** Full-bleed background image behind the centered device on the work listing. Falls back to a project screen, then the banner color. */
  bannerImage?: string;
  /** Client / company the work was for, e.g. "Helios Growth Partners". */
  client?: string;
  /** e.g. "The Netherlands ©2023" */
  locationYear?: string;
  /** e.g. "Design & Development" */
  role?: string;
  /** Engagement scope, e.g. "UX Research, UI Design". */
  scope?: string;
  /** Live project URL — renders a "Visit live site" button in the case header. */
  liveUrl?: string;
  /** Demonstration content: homepage surfaces render a subtle "Demo" tag. */
  demo?: boolean;
  /** Tool names shown in the info row, e.g. ["Figma", "React"] */
  tools?: string[];
  /** Primary device type — drives which device frame renders in showcase cards. */
  deviceType?: DeviceType;
}

/** A resolved work entry: frontmatter + routing slug. */
export interface Work extends WorkFrontmatter {
  slug: string;
}
