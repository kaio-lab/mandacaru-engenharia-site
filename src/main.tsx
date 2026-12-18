import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { resolveRoute } from "./routes";
import "./styles.css";

const container = document.getElementById("root")!;
const app = <StrictMode>{resolveRoute(window.location.pathname).element}</StrictMode>;

// Páginas pré-renderizadas no build chegam com o HTML pronto: o React só "acorda" a página.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
