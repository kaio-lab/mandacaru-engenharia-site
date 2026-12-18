import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { renderHead, resolveRoute, staticPaths } from "./routes";

export { staticPaths };
export { seoConfig } from "./content/seoPages";

export function render(path: string) {
  const route = resolveRoute(path);
  return { html: renderToString(<StrictMode>{route.element}</StrictMode>), head: renderHead(route.head) };
}
