import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

type DeployEnv = "production" | "preview";

function resolveDeployEnv(): DeployEnv {
  const explicit = process.env.DEPLOY_ENV;
  if (explicit === "production" || explicit === "preview") return explicit;
  // Backstop for a Pages environment with DEPLOY_ENV unset: production builds
  // from `release` (see .github/workflows/release.yml).
  if (process.env.CF_PAGES_BRANCH === "release") return "production";
  if (process.env.CF_PAGES === "1") return "preview";
  return "preview";
}

const deployEnv = resolveDeployEnv();
const docsHost =
  deployEnv === "production"
    ? "https://docs.trakrf.id"
    : "https://docs.preview.trakrf.id";
const appHost =
  deployEnv === "production"
    ? "https://app.trakrf.id"
    : "https://app.preview.trakrf.id";
const specUrl = `${appHost}/api/openapi.yaml`;

const config: Config = {
  title: "TrakRF Docs",
  tagline: "RFID Asset Tracking Platform",
  favicon: "img/logo.png",

  future: {
    v4: true,
  },

  url: docsHost,
  baseUrl: "/",

  customFields: {
    deployEnv,
    docsHost,
    appHost,
  },

  onBrokenLinks: "throw",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  plugins: [
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          { from: "/docs/app-tour/inventory", to: "/docs/app-tour/scan" },
          { from: "/docs/app-tour/home", to: "/docs/app-tour/scan" },
          { from: "/docs/app-tour/barcode", to: "/docs/app-tour/scan" },
          { from: "/app-tour/inventory", to: "/docs/app-tour/scan" },
          { from: "/app-tour/home", to: "/docs/app-tour/scan" },
          { from: "/app-tour/barcode", to: "/docs/app-tour/scan" },
        ],
      },
    ],
    [
      "docusaurus-plugin-llms",
      {
        generateLLMsTxt: true,
        generateLLMsFullTxt: true,
        generateMarkdownFiles: true,
        preserveDirectoryStructure: true,
        addMdExtension: true,
        excludeImports: true,
        removeDuplicateHeadings: true,
        rootContent: [
          "This file links every documentation page to its Markdown version. Fetching a single page's `.md` is the most reliable way for an agent to read it.",
          "",
          `- [Full documentation in one file](${docsHost}/llms-full.txt): every page's content. Large; older changelog entries are linked rather than included.`,
          `- [API documentation in one file](${docsHost}/llms-api.txt): the API concept guides only.`,
        ].join("\n"),
        customLLMFiles: [
          {
            filename: "llms-api.txt",
            includePatterns: ["api/**/*.md", "api/**/*.mdx"],
            fullContent: true,
            title: "TrakRF API Documentation",
            description: "Integrator-focused API reference and conventions",
          },
        ],
      },
    ],
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/trakrf/docs/edit/main/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
    [
      "redocusaurus",
      {
        specs: [
          {
            id: "trakrf-api",
            spec: specUrl,
            route: "/api",
          },
        ],
        theme: {
          primaryColor: "#2e8555",
        },
      },
    ],
  ],

  themeConfig: {
    image: "img/logo.png",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "TrakRF Docs",
      logo: {
        alt: "TrakRF Logo",
        src: "img/logo.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "userGuideSidebar",
          position: "left",
          label: "User Guide",
        },
        {
          type: "docSidebar",
          sidebarId: "appTourSidebar",
          position: "left",
          label: "App Tour",
        },
        {
          type: "docSidebar",
          sidebarId: "apiSidebar",
          position: "left",
          label: "API",
        },
        { to: "/api", label: "API Reference", position: "left" },
        {
          type: "docSidebar",
          sidebarId: "integrationsSidebar",
          position: "left",
          label: "Integrations",
        },
        {
          type: "docSidebar",
          sidebarId: "releaseNotesSidebar",
          position: "left",
          label: "Release Notes",
        },
        {
          type: "docSidebar",
          sidebarId: "productBacklogSidebar",
          position: "left",
          label: "Backlog",
        },
        {
          href: "https://github.com/trakrf/docs",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Documentation",
          items: [
            {
              label: "Getting Started",
              to: "/docs/getting-started",
            },
            {
              label: "API Reference",
              to: "/api",
            },
            {
              label: "Release Notes",
              to: "/docs/release-notes",
            },
            {
              label: "Product Backlog",
              to: "/docs/product-backlog",
            },
          ],
        },
        {
          title: "TrakRF",
          items: [
            {
              label: "Platform",
              href: "https://trakrf.id",
            },
            {
              label: "GitHub",
              href: "https://github.com/trakrf",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              to: "/privacy",
            },
            {
              label: "Terms and Conditions",
              to: "/terms",
            },
            {
              label: "SMS Opt-In",
              to: "/sms-opt-in",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} DevOps To AI LLC dba TrakRF. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
