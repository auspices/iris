import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  addons: ["@storybook/addon-docs"],
  staticDirs: ["../dist/agents"],
  stories: ["../stories/**/*.stories.tsx"],
  // Order groups here and keep related stories in their source order.
  // Explicit IDs in moved files preserve existing story URLs.
  storySorts: [
    {
      method: "alphabetical",
      order: [
        "Foundations",
        ["Overview", "Sizing", "Theme"],
        "Components",
        [
          "Layout",
          "Actions",
          "Forms",
          ["Inputs", "Choices", "Validation"],
          "Navigation",
          ["Links and pagination", "Tabs", "Accordion and disclosure"],
          "Menus",
          ["Dropdown", "Context menu", "Menu bar"],
          "Overlays",
          "Feedback",
          "Content",
          "Data display",
          "Media",
          "Utilities",
        ],
        "Patterns",
        [
          "Layout",
          "Joined grids",
          "Actions",
          "Forms",
          "Navigation",
          "Overlays",
          "Feedback",
          "Content and media",
        ],
        "Examples",
        ["Archive", "Inventory table", "Plotter", "Gaea"],
      ],
    },
  ],
  typescript: { reactDocgen: false },
};

export default config;
