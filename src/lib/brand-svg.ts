/** Concept A mark as a standalone SVG string (for server-rendered images like OG / app icons). */
const outer = "M40.5 7 H59.5 L95 93 H5 Z";
const counter = "M50 25 L28 93 H72 Z";
const band = "M0 69 Q50 45 100 69 L100 86 Q50 63 0 86 Z";
const joint = "M0 69 Q50 45 100 69";

export function markSvg(fill: string, accent: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><path d="${counter}" fill="#000"/><path d="${band}" fill="#fff"/><path d="${joint}" fill="none" stroke="#000" stroke-width="3.8"/><circle cx="50" cy="50.5" r="9.2" fill="#000"/></mask></defs><path d="${outer}" fill="${fill}" mask="url(#m)"/><circle cx="50" cy="50.5" r="6.4" fill="${accent}"/></svg>`;
}

export const markDataUri = (fill: string, accent: string) =>
  `data:image/svg+xml;base64,${Buffer.from(markSvg(fill, accent)).toString("base64")}`;
