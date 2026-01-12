import { createTheme } from "@mantine/core";
import { colors } from "@/theme/foundations/colors";
import { components } from "@/theme/components";
import { variantColorResolver } from "./foundations/variantColorResolver";

// 2. Create the Theme Instance
export const theme = createTheme({
  // Define the custom palettes
  colors,
  components,
  primaryColor: "sky",
  primaryShade: 5,
  fontFamily: "Open Sans, sans-serif",
  fontFamilyMonospace: "Roboto Mono, monospace",
  headings: {
    fontFamily: "Montserrat, sans-serif",
    fontWeight: "700",
    sizes: {
      h2: {
        fontWeight: "600",
      },
      h4: {
        fontWeight: "600",
        lineHeight: "25px",
        fontSize: "18px",
      },
    },
  },
  variantColorResolver,
});
