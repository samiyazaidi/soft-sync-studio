import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { env } from "node:process";

/**
 * Content Security Policy for the production build. GitHub Pages can't send
 * custom headers, so the policy is added as a <meta> tag. It only allows:
 * our own files and EmailJS (contact form).
 * Inline style attributes are needed by the animation library.
 * Build-only, because the dev server relies on inline scripts for hot reload.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self' https://api.emailjs.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

function securityMeta(): Plugin {
  return {
    name: "security-meta",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(
        "<head>",
        `<head>\n    <meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}" />`,
      );
    },
  };
}

export default defineConfig({
  // On GitHub Pages the site lives at /<repository-name>/, so the path follows
  // the repository automatically (e.g. /soft-sync-studio/). Locally it's "/".
  // Set SITE_BASE="/" once you use a custom domain.
  base: env.SITE_BASE
    ?? (env.GITHUB_ACTIONS && env.GITHUB_REPOSITORY
      ? `/${env.GITHUB_REPOSITORY.split("/")[1]}/`
      : "/"),

  plugins: [react(), tailwindcss(), securityMeta()],
});
