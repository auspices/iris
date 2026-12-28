import { definePreview } from "@storybook/react-vite";
import "../styles/iris.css";
import "../stories/preview.css";

export default definePreview({
  // The mobile addon drawer mounts after the story has rendered. Give the
  // manager the complete snippet during preparation, before it opens.
  argsEnhancers: [
    ({ title, parameters }) => {
      const source = parameters.docs?.source;
      if (
        source?.originalSource &&
        !source.code &&
        (title.startsWith("Components/") ||
          title === "Layout/Joined" ||
          title === "Theme")
      ) {
        const imports = [
          'import * as Iris from "@auspices/iris";',
          'import "@auspices/iris/styles.css";',
        ];
        const hooks = ["useEffect", "useRef", "useState"].filter((hook) =>
          source.originalSource.includes(hook),
        );
        if (hooks.length)
          imports.unshift(`import { ${hooks.join(", ")} } from "react";`);
        source.code = imports.join("\n") + "\n\n" + source.originalSource;
      }
      return {};
    },
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      codePanel: true,
      source: {
        type: "code",
      },
    },
    options: {
      storySort: {
        order: [
          "Iris",
          ["Overview", "Plotter"],
          "Theme",
          "Examples",
          "Components",
          "Layout",
          "Forms",
          "Navigation",
          "Overlays",
          "Feedback",
        ],
      },
    },
  },
});
