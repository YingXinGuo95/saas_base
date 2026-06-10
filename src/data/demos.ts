export interface Demo {
  slug: string;
  /** 生成 SVG 缩略图的函数，接收翻译后的标题文本 */
  thumbnailSvg: (label: string) => string;
}

const placeholderThumbnail = (label: string, color: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225" viewBox="0 0 400 225">
    <rect width="400" height="225" fill="${color}" rx="8"/>
    <text x="200" y="112" text-anchor="middle" fill="white" font-size="18" font-family="sans-serif" font-weight="bold">${escapeXml(label)}</text>
    <text x="200" y="140" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-size="13" font-family="sans-serif">Interactive Demo</text>
  </svg>`;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const demos: Demo[] = [
  {
    slug: "tianji-horse-race",
    thumbnailSvg: (label: string) => placeholderThumbnail(label, "#4F46E5"),
  },
  {
    slug: "area-model",
    thumbnailSvg: (label: string) => placeholderThumbnail(label, "#059669"),
  },
  {
    slug: "fraction-wall",
    thumbnailSvg: (label: string) => placeholderThumbnail(label, "#D97706"),
  },
  {
    slug: "probability-spinner",
    thumbnailSvg: (label: string) => placeholderThumbnail(label, "#DC2626"),
  },
  {
    slug: "function-plotter",
    thumbnailSvg: (label: string) => placeholderThumbnail(label, "#7C3AED"),
  },
  {
    slug: "geometry-simulator",
    thumbnailSvg: (label: string) => placeholderThumbnail(label, "#0D9488"),
  },
];

export function getDemoBySlug(slug: string): Demo | undefined {
  return demos.find((demo) => demo.slug === slug);
}
