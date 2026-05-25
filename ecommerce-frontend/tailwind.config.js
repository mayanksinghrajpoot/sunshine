/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
  "extend": {
    "colors": {
      "primary-fixed-dim": "#b4c5ff",
      "surface-variant": "#e0e3e5",
      "on-primary-fixed-variant": "#003ea8",
      "secondary": "#505f76",
      "on-error-container": "#93000a",
      "on-surface-variant": "#434655",
      "tertiary-fixed": "#ffdbcd",
      "on-secondary-fixed-variant": "#38485d",
      "tertiary": "#943700",
      "surface-bright": "#f7f9fb",
      "background": "#f7f9fb",
      "on-secondary-container": "#54647a",
      "on-primary-container": "#eeefff",
      "outline": "#737686",
      "surface-container-lowest": "#ffffff",
      "surface": "#f7f9fb",
      "surface-dim": "#d8dadc",
      "secondary-container": "#d0e1fb",
      "on-tertiary-fixed": "#360f00",
      "on-error": "#ffffff",
      "outline-variant": "#c3c6d7",
      "error": "#ba1a1a",
      "on-tertiary-container": "#ffede6",
      "on-primary": "#ffffff",
      "surface-container-low": "#f2f4f6",
      "surface-container-highest": "#e0e3e5",
      "surface-tint": "#0053db",
      "surface-container": "#eceef0",
      "on-background": "#191c1e",
      "on-secondary-fixed": "#0b1c30",
      "on-surface": "#191c1e",
      "inverse-surface": "#2d3133",
      "tertiary-fixed-dim": "#ffb596",
      "on-tertiary": "#ffffff",
      "primary": "#004ac6",
      "error-container": "#ffdad6",
      "surface-container-high": "#e6e8ea",
      "secondary-fixed": "#d3e4fe",
      "inverse-on-surface": "#eff1f3",
      "on-primary-fixed": "#00174b",
      "on-secondary": "#ffffff",
      "primary-container": "#2563eb",
      "on-tertiary-fixed-variant": "#7d2d00",
      "inverse-primary": "#b4c5ff",
      "tertiary-container": "#bc4800",
      "primary-fixed": "#dbe1ff",
      "secondary-fixed-dim": "#b7c8e1"
    },
    "borderRadius": {
      "DEFAULT": "0.25rem",
      "lg": "0.5rem",
      "xl": "0.75rem",
      "full": "9999px"
    },
    "spacing": {
      "xl": "32px",
      "margin-mobile": "16px",
      "xs": "4px",
      "sm": "8px",
      "base": "4px",
      "lg": "24px",
      "gutter": "24px",
      "md": "16px",
      "margin-desktop": "32px"
    },
    "fontFamily": {
      "headline-sm": [
        "Inter"
      ],
      "headline-md": [
        "Inter"
      ],
      "body-md": [
        "Inter"
      ],
      "label-sm": [
        "Inter"
      ],
      "body-sm": [
        "Inter"
      ],
      "headline-lg": [
        "Inter"
      ],
      "body-lg": [
        "Inter"
      ],
      "headline-xl": [
        "Inter"
      ],
      "headline-xl-mobile": [
        "Inter"
      ],
      "label-md": [
        "Inter"
      ],
      "headline-lg-mobile": [
        "Inter"
      ]
    },
    "fontSize": {
      "headline-sm": [
        "16px",
        {
          "lineHeight": "24px",
          "fontWeight": "600"
        }
      ],
      "headline-md": [
        "20px",
        {
          "lineHeight": "28px",
          "fontWeight": "600"
        }
      ],
      "body-md": [
        "16px",
        {
          "lineHeight": "24px",
          "fontWeight": "400"
        }
      ],
      "label-sm": [
        "12px",
        {
          "lineHeight": "16px",
          "letterSpacing": "0.05em",
          "fontWeight": "600"
        }
      ],
      "body-sm": [
        "14px",
        {
          "lineHeight": "20px",
          "fontWeight": "400"
        }
      ],
      "headline-lg": [
        "24px",
        {
          "lineHeight": "32px",
          "letterSpacing": "-0.01em",
          "fontWeight": "600"
        }
      ],
      "body-lg": [
        "18px",
        {
          "lineHeight": "28px",
          "fontWeight": "400"
        }
      ],
      "headline-xl": [
        "36px",
        {
          "lineHeight": "44px",
          "letterSpacing": "-0.02em",
          "fontWeight": "700"
        }
      ],
      "headline-xl-mobile": [
        "28px",
        {
          "lineHeight": "34px",
          "fontWeight": "700"
        }
      ],
      "label-md": [
        "14px",
        {
          "lineHeight": "20px",
          "fontWeight": "500"
        }
      ],
      "headline-lg-mobile": [
        "20px",
        {
          "lineHeight": "28px",
          "fontWeight": "600"
        }
      ]
    }
  }
},
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ],
};
