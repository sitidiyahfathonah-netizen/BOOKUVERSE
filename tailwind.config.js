/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html"],
  theme: {
    extend: {
      screens: {
        sm: "340px",
        md: "540px",
        lg: "768px",
        xl: "1180px",
      },
      keyframes: {
        move: {
          "50%": { transform: "translateY(-1rem)" }
        }
      },
      animation: {
        movingY: "move 3s linear infinite"
      },
      fontFamily: {
        jost: ["Jost", "sans-serif"],
        limelight: ["Limelight", "sans-serif"], // <--- Sudah berganti ke Limelight!
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "12px",
          md: "32px"
        }
      }
    },
  },
  plugins: [],
}

