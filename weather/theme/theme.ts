import { createTheme, MantineColorsTuple } from "@mantine/core";

// Paleta de cores Neutral
const neutralTheme: MantineColorsTuple = [
  "hsl(0, 0%, 100%)", // Neutral 0 - White
  "hsl(250, 6%, 84%)", // Neutral 200
  "hsl(240, 6%, 70%)", // Neutral 300
  "hsl(243, 23%, 30%)", // Neutral 600
  "hsl(243, 23%, 24%)", // Neutral 700
  "hsl(243, 27%, 20%)", // Neutral 800
  "hsl(243, 96%, 9%)", // Neutral 900
  "hsl(243, 96%, 9%)", // Neutral 900
  "hsl(243, 96%, 9%)", // Neutral 900
  "hsl(243, 96%, 9%)", // Neutral 900
];

// Paleta de cores Orange
const orangeTheme: MantineColorsTuple = [
  "hsl(28, 100%, 95%)", // Lightest orange
  "hsl(28, 100%, 90%)",
  "hsl(28, 100%, 80%)",
  "hsl(28, 100%, 70%)",
  "hsl(28, 100%, 60%)",
  "hsl(28, 100%, 52%)", // Orange 500
  "hsl(28, 100%, 45%)",
  "hsl(28, 100%, 40%)",
  "hsl(28, 100%, 35%)",
  "hsl(28, 100%, 30%)",
];

// Paleta de cores Blue
const blueTheme: MantineColorsTuple = [
  "hsl(233, 67%, 95%)", // Lightest blue
  "hsl(233, 67%, 85%)",
  "hsl(233, 67%, 75%)",
  "hsl(233, 67%, 65%)",
  "hsl(233, 67%, 56%)", // Blue 500
  "hsl(248, 70%, 50%)",
  "hsl(248, 70%, 45%)",
  "hsl(248, 70%, 36%)", // Blue 700
  "hsl(248, 70%, 30%)",
  "hsl(248, 70%, 25%)",
];

export const theme = createTheme({
  primaryColor: "neutral",
  colors: {
    neutral: neutralTheme,
    orange: orangeTheme,
    blue: blueTheme,
  },
  primaryShade: { light: 5, dark: 6 },
  fontFamily: "var(--font-dm-sans), DM Sans, sans-serif",
  fontFamilyMonospace: "var(--font-dm-sans), DM Sans, monospace",
  headings: {
    fontFamily:
      "var(--font-bricolage-grotesque), Bricolage Grotesque, sans-serif",
  },
  fontSizes: {
    xs: "14px",
    sm: "16px",
    md: "18px", // Base font size from style guide
    lg: "20px",
    xl: "24px",
  },
  defaultRadius: "md",
  components: {
    Button: {
      defaultProps: {
        radius: "md",
      },
    },
    Input: {
      defaultProps: {
        radius: "md",
      },
    },
    Card: {
      defaultProps: {
        radius: "md",
        shadow: "sm",
      },
    },
  },
  other: {
    // Cores do style guide
    neutral: {
      900: "hsl(243, 96%, 9%)",
      800: "hsl(243, 27%, 20%)",
      700: "hsl(243, 23%, 24%)",
      600: "hsl(243, 23%, 30%)",
      300: "hsl(240, 6%, 70%)",
      200: "hsl(250, 6%, 84%)",
      0: "hsl(0, 0%, 100%)",
    },
    orange: {
      500: "hsl(28, 100%, 52%)",
    },
    blue: {
      500: "hsl(233, 67%, 56%)",
      700: "hsl(248, 70%, 36%)",
    },
  },
});
