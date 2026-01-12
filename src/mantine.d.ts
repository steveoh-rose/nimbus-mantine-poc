import {
  DefaultMantineColor,
  MantineColorsTuple,
  type AlertVariant,
} from "@mantine/core";

type ExtendedCustomColors = "sky" | DefaultMantineColor;

type ExtendedAlertVariants = AlertVariant | "info";

declare module "@mantine/core" {
  // exporting custom colors
  export interface MantineThemeColorsOverride {
    colors: Record<ExtendedCustomColors, MantineColorsTuple>;
  }
  // exporting custom variant
  export interface AlertProps {
    variant?: ExtendedAlertVariants;
  }
}
