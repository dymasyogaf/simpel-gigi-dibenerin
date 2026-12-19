import type { APIRoute } from "astro";
import { CLINIC } from "../data/clinic";

export const GET: APIRoute = ({ site }) => {
  const body = CLINIC.isDemoMode
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n${site ? `Sitemap: ${new URL("/sitemap-index.xml", site).toString()}\n` : ""}`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
