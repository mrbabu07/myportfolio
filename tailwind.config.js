// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   darkMode: "class",
//   theme: {
//     extend: {
//       colors: {
//         /* 🔧 REQUIRED FIX (do not change values later unless needed) */
//         border: "#e5e7eb",
//         input: "#e5e7eb",
//         ring: "#06b6d4",

//         /* ✅ YOUR ORIGINAL COLORS (UNCHANGED) */
//         primary: "#06b6d4", // Cyan-500
//         "primary-hover": "#0891b2", // Cyan-600
//         "background-light": "#f8fafc", // Slate-50
//         "background-dark": "#0f172a", // Slate-900
//         "surface-light": "#ffffff",
//         "surface-dark": "#1e293b", // Slate-800
//         "accent-purple": "#a855f7",
//       },
//       fontFamily: {
//         display: ["Outfit", "sans-serif"],
//         body: ["Outfit", "sans-serif"],
//       },
//       borderRadius: {
//         DEFAULT: "0.75rem",
//       },
//       animation: {
//         "spin-slow": "spin 3s linear infinite",
//         "bounce-slow": "bounce 3s infinite",
//         "pulse-slow": "pulse 3s infinite",
//       },
//       backgroundImage: {
//         "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
//         "gradient-conic":
//           "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* 🔧 REQUIRED FIX (shadcn/ui compatibility) */
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        /* ✅ YOUR ORIGINAL COLORS */
        primary: {
          DEFAULT: "#06b6d4", // Cyan-500
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4", // Main
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          hover: "#0891b2",
        },

        accent: {
          purple: "#a855f7",
          pink: "#ec4899",
          blue: "#3b82f6",
          green: "#10b981",
          orange: "#f59e0b",
        },

        background: {
          light: "#f8fafc", // Slate-50
          dark: "#0f172a", // Slate-900
        },

        surface: {
          light: "#ffffff",
          dark: "#1e293b", // Slate-800
        },

        // Semantic colors
        success: {
          DEFAULT: "#10b981",
          light: "#d1fae5",
          dark: "#047857",
        },
        warning: {
          DEFAULT: "#f59e0b",
          light: "#fef3c7",
          dark: "#d97706",
        },
        error: {
          DEFAULT: "#ef4444",
          light: "#fee2e2",
          dark: "#dc2626",
        },
        info: {
          DEFAULT: "#3b82f6",
          light: "#dbeafe",
          dark: "#1e40af",
        },
      },

      fontFamily: {
        display: ["Outfit", "Inter", "sans-serif"],
        body: ["Outfit", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },

      fontSize: {
        // Fluid typography
        "2xs": ["0.625rem", { lineHeight: "0.75rem" }],
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1" }],
        "6xl": ["3.75rem", { lineHeight: "1" }],
        "7xl": ["4.5rem", { lineHeight: "1" }],
        "8xl": ["6rem", { lineHeight: "1" }],
        "9xl": ["8rem", { lineHeight: "1" }],
      },

      spacing: {
        // Additional spacing values
        18: "4.5rem",
        88: "22rem",
        128: "32rem",
        144: "36rem",
      },

      borderRadius: {
        DEFAULT: "0.75rem",
        none: "0",
        sm: "0.125rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
        full: "9999px",
      },

      boxShadow: {
        // Custom shadows
        "glow-sm": "0 0 10px -2px rgba(6, 182, 212, 0.3)",
        glow: "0 0 20px -5px rgba(6, 182, 212, 0.4)",
        "glow-md": "0 0 30px -5px rgba(6, 182, 212, 0.5)",
        "glow-lg": "0 0 40px -5px rgba(6, 182, 212, 0.6)",
        "glow-purple": "0 0 20px -5px rgba(168, 85, 247, 0.4)",
        "glow-mixed":
          "0 0 30px -5px rgba(6, 182, 212, 0.4), 0 0 50px -10px rgba(168, 85, 247, 0.3)",
        inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
        "inner-lg": "inset 0 4px 8px 0 rgba(0, 0, 0, 0.1)",
      },

      animation: {
        // Existing
        "spin-slow": "spin 3s linear infinite",
        "bounce-slow": "bounce 3s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",

        // New animations
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "fade-in-down": "fadeInDown 0.6s ease-out forwards",
        "fade-in-left": "fadeInLeft 0.6s ease-out forwards",
        "fade-in-right": "fadeInRight 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        "slide-in-up": "slideInUp 0.4s ease-out forwards",
        "slide-in-down": "slideInDown 0.4s ease-out forwards",
        shake: "shake 0.5s ease-in-out",
        wiggle: "wiggle 1s ease-in-out infinite",
        "gradient-shift": "gradientShift 3s ease infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        typewriter: "typewriter 3s steps(40) forwards",
        blink: "blink 1s step-end infinite",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          from: { opacity: "0", transform: "translateY(-30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          from: { opacity: "0", transform: "translateX(-30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          from: { opacity: "0", transform: "translateX(30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        slideInUp: {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        slideInDown: {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(0)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-10px)" },
          "75%": { transform: "translateX(10px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-5deg)" },
          "75%": { transform: "rotate(5deg)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px -5px rgba(6, 182, 212, 0.3)" },
          "50%": { boxShadow: "0 0 40px -5px rgba(6, 182, 212, 0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        typewriter: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },

      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-primary": "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
        "gradient-purple": "linear-gradient(135deg, #a855f7 0%, #9333ea 100%)",
        "gradient-mixed": "linear-gradient(135deg, #06b6d4 0%, #a855f7 100%)",
        "gradient-sunset":
          "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "gradient-ocean": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "gradient-mesh":
          "radial-gradient(at 40% 20%, rgba(6, 182, 212, 0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(168, 85, 247, 0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(59, 130, 246, 0.2) 0px, transparent 50%)",
        shimmer:
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
      },

      backdropBlur: {
        xs: "2px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "40px",
        "3xl": "64px",
      },

      transitionDuration: {
        400: "400ms",
        600: "600ms",
        800: "800ms",
        900: "900ms",
      },

      transitionTimingFunction: {
        "in-expo": "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
        "in-out-expo": "cubic-bezier(1, 0, 0, 1)",
        "in-circ": "cubic-bezier(0.6, 0.04, 0.98, 0.335)",
        "out-circ": "cubic-bezier(0.075, 0.82, 0.165, 1)",
        "in-out-circ": "cubic-bezier(0.785, 0.135, 0.15, 0.86)",
      },

      zIndex: {
        60: "60",
        70: "70",
        80: "80",
        90: "90",
        100: "100",
      },

      aspectRatio: {
        "4/3": "4 / 3",
        "3/2": "3 / 2",
        "2/3": "2 / 3",
        "9/16": "9 / 16",
      },

      // Container queries
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "4rem",
          xl: "5rem",
          "2xl": "6rem",
        },
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1536px",
        },
      },

      // Typography
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "65ch",
            color: "inherit",
            a: {
              color: "#06b6d4",
              "&:hover": {
                color: "#0891b2",
              },
            },
            h1: {
              fontWeight: "700",
            },
            h2: {
              fontWeight: "600",
            },
            code: {
              color: "#06b6d4",
              backgroundColor: "rgba(6, 182, 212, 0.1)",
              padding: "0.25rem 0.5rem",
              borderRadius: "0.25rem",
              fontWeight: "500",
            },
          },
        },
      },

      // Screens for responsive design
      screens: {
        xs: "475px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [
    // Custom plugin for animation delays
    function ({ addUtilities }) {
      const delays = {};
      for (let i = 1; i <= 10; i++) {
        delays[`.animate-delay-${i * 100}`] = {
          "animation-delay": `${i * 100}ms`,
        };
      }
      addUtilities(delays);
    },

    // Custom plugin for text stroke
    function ({ addUtilities }) {
      const textStrokeUtilities = {
        ".text-stroke-1": {
          "-webkit-text-stroke": "1px currentColor",
        },
        ".text-stroke-2": {
          "-webkit-text-stroke": "2px currentColor",
        },
        ".text-stroke-primary": {
          "-webkit-text-stroke": "2px #06b6d4",
        },
        ".text-stroke-white": {
          "-webkit-text-stroke": "2px white",
        },
      };
      addUtilities(textStrokeUtilities);
    },

    // Custom plugin for scrollbar hiding
    function ({ addUtilities }) {
      addUtilities({
        ".scrollbar-hide": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        },
        ".scrollbar-default": {
          "-ms-overflow-style": "auto",
          "scrollbar-width": "auto",
          "&::-webkit-scrollbar": {
            display: "block",
          },
        },
      });
    },

    // Glass morphism utilities
    function ({ addUtilities }) {
      addUtilities({
        ".glass": {
          "backdrop-filter": "blur(12px) saturate(180%)",
          "-webkit-backdrop-filter": "blur(12px) saturate(180%)",
          "background-color": "rgba(255, 255, 255, 0.75)",
          border: "1px solid rgba(209, 213, 219, 0.3)",
        },
        ".glass-dark": {
          "backdrop-filter": "blur(12px) saturate(180%)",
          "-webkit-backdrop-filter": "blur(12px) saturate(180%)",
          "background-color": "rgba(30, 41, 59, 0.75)",
          border: "1px solid rgba(51, 65, 85, 0.3)",
        },
      });
    },
  ],
};