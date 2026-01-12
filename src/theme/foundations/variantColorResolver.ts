import {
  defaultVariantColorsResolver,
  type VariantColorsResolver,
} from "@mantine/core";

// docs: https://mantine.dev/styles/variants-sizes/#variantcolorresolver
export const variantColorResolver: VariantColorsResolver = (input) => {
  const defaultResolvedColors = defaultVariantColorsResolver(input);

  /*
   * Here I am trying to create a new variant called "info"
   * This custom variant would be available for Alert, Avatar, Button, Badge and ActionIcon components as per docs
   * It seems the background color is applied correctly when the "info" variant is used but the font color defined here is being overriding by mantine.
   * I think it is related to the autoContrast
   */

  if (input.variant === "info") {
    return {
      background: "var(--mantine-color-sky-8)",
      hover: "var(--mantine-color-sky-8)",
      // even setting the color white here, mantine still overriding it to black in [data-mantine-color-scheme='light']
      color: "var(--mantine-color-white)",
      border: "none",
    };
  }

  return defaultResolvedColors;
};
