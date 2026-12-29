import type { Config } from "@react-router/dev/config";

export default {
  // GitHub Pages has no server.
  ssr: false,
  basename: "/cp-test-react-router/",
} satisfies Config;
