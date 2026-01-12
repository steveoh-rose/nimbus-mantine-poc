import { Alert } from "@mantine/core";


// this is just trying override variant "info" color
export const AlertTheme = Alert.extend({
  defaultProps: {
    autoContrast: false,
  },
  vars: (theme, props) => {
    if (props.variant === "info") {
      return {
        root: {
          "--alert-color": theme.white,
          color: "var(--alert-color)",
        },
      };
    }
    return { root: {} };
  },
});
