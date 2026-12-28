import { definePreview } from "@storybook/react-vite";
import "../styles/iris.css";
import "../stories/preview.css";

export default definePreview({
  parameters: {
    layout: "fullscreen",
    docs: {
      codePanel: true,
      source: {
        type: "dynamic",
        transform(
          rendered: string,
          context: {
            title: string;
            parameters: { docs?: { source?: { originalSource?: string } } };
          },
        ) {
          const source = context.parameters.docs?.source?.originalSource;
          if (!source || !context.title.startsWith("Components/"))
            return source ?? rendered;
          const imports = [
            'import * as Iris from "@auspices/iris";',
            'import "@auspices/iris/styles.css";',
          ];
          if (source.includes("useState"))
            imports.unshift('import { useState } from "react";');
          return imports.join("\n") + "\n\n" + source;
        },
      },
    },
    options: {
      storySort: {
        order: [
          "Iris",
          ["Overview", "Plotter"],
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
