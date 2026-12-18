import type { Preview } from "@storybook/react-vite";
import "../src/styles/index.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "padded",
    backgrounds: {
      options: {
        "surface": { name: "surface", value: "var(--background)" },
        "raised": { name: "raised", value: "var(--surface)" },
        "alt": { name: "alt", value: "var(--surface-alt)" },
      },
    },
    a11y: {
      test: "todo",
    },
  },
  initialGlobals: {
    backgrounds: {
      value: "surface",
    },
  },
};

export default preview;
