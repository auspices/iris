import { defineGlobalStyles } from "@pandacss/dev";

// Size is inherited through plain DOM, including content rendered on the server.
function scale(
  mobile: number,
  desktop: number,
  vertical: number,
  horizontal: number,
  control: number,
) {
  return {
    "--iris-size": mobile / 16 + "rem",
    "--iris-py": vertical / 16 + "rem",
    "--iris-px": horizontal / 16 + "rem",
    "--iris-control": control / 16 + "rem",
    "--iris-clear-size": vertical < 8 ? "1rem" : "1.5rem",
    "@media (min-width: 48em)": { "--iris-size": desktop / 16 + "rem" },
  };
}

export const sizes = defineGlobalStyles({
  ":root:not([data-iris-size]), [data-iris-size=medium]": scale(
    14,
    16,
    8,
    16,
    22,
  ),
  "[data-iris-size=xsmall]": scale(12, 12, 2, 6, 16),
  "[data-iris-size=small]": scale(12, 14, 4, 8, 18),
  "[data-iris-size=large]": scale(16, 18, 12, 24, 24),
});
