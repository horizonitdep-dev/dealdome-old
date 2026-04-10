import type { Config } from "tailwindcss";
// import { fontFamily } from "tailwindcss/defaultTheme";
export default {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        "gutter-default": "var(--gutter-default)",
        "gutter-condensed": "var(--gutter-condensed)",
        "gutter-spacious": "var(--gutter-spacious)",
        "space-1": "var(--space-1)",
        "space-2": "var(--space-2)",
        "space-3": "var(--space-3)",
        "space-4": "var(--space-4)",
        "space-5": "var(--space-5)",
        "space-6": "var(--space-6)",
        "space-7": "var(--space-7)",
        "space-8": "var(--space-8)",
        "space-9": "var(--space-9)",
        "space-10": "var(--space-10)",
        "spacer-0": "var(--spacer-0)",
        "spacer-1": "var(--spacer-1)",
        "spacer-2": "var(--spacer-2)",
        "spacer-3": "var(--spacer-3)",
        "spacer-4": "var(--spacer-4)",
        "spacer-5": "var(--spacer-5)",
        "spacer-6": "var(--spacer-6)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "hsl(var(--primary-foreground))",
          "10": "var(--primary-10)",
          "20": "var(--primary-20)",
          "30": "var(--primary-30)",
          "40": "var(--primary-40)",
          "50": "var(--primary-50)",
          "60": "var(--primary-60)",
          "70": "var(--primary-70)",
          "80": "var(--primary-80)",
          "90": "var(--primary-90)",
          "100": "var(--primary-100)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          "10": "var(--secondary-10)",
          "20": "var(--secondary-20)",
          "30": "var(--secondary-30)",
          "40": "var(--secondary-40)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontSize: {
        h1: [
          "18px",
          {
            lineHeight: "24px",
          },
        ],
        h2: [
          "16px",
          {
            lineHeight: "24px",
          },
        ],
        h3: [
          "14px",
          {
            lineHeight: "24px",
          },
        ],
        h4: [
          "12px",
          {
            lineHeight: "24px",
          },
        ],
        subtitle1: [
          "18px",
          {
            lineHeight: "24px",
          },
        ],
        subtitle2: [
          "16px",
          {
            lineHeight: "24px",
          },
        ],
        body1: [
          "14px",
          {
            lineHeight: "24px",
          },
        ],
      },
      fontFamily: {
        "sf-pro": "var(--font-sf-pro)",
        inter: "var(--font-inter)",
        poppins: "var(--font-poppins)",
        roboto: "var(--font-roboto)",
        archivo: "var(--font-archivo)",
        songMyung: "var(--font-songMyung)",
      },
      extend: {
        spacing: {
          button: {
            large: "16px",
            medium: "14px",
            small: "12px",
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
