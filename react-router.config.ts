import type { Config } from "@react-router/dev/config";

// GitHub Codespaces serves the app from a forwarded address but passes requests
// to the dev server as localhost, so React Router's origin check would reject
// every form submission. Allow only this codespace's own address.
const codespaceName = process.env.CODESPACE_NAME;
const forwardingDomain =
  process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN ?? "app.github.dev";

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,
  allowedActionOrigins: codespaceName
    ? [`${codespaceName}-5173.${forwardingDomain}`, "localhost:5173"]
    : [],
} satisfies Config;
