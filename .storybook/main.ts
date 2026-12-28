import type { StorybookConfig } from "@storybook/react-vite";
const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  addons: ["@storybook/addon-docs"],
  stories: [
    "../stories/Iris.stories.tsx",
    "../stories/Sizing.stories.tsx",
    "../stories/!(Iris|Sizing).stories.tsx",
    "../stories/components/*.stories.tsx",
  ],
  typescript: { reactDocgen: false },
};
export default config;
