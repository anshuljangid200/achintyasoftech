import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                brand: {
                    orange: "#ED9529",
                    purple: "#C6C1EA",
                },
                purple: {
                    400: "#c084fc",
                    500: "#a855f7",
                    600: "#9333ea",
                },
                blue: {
                    500: "#3b82f6",
                },
                cyan: {
                    400: "#22d3ee",
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            animation: {
                "spin-slow": "spin 3s linear infinite",
                "bounce-slow": "bounce 3s infinite",
            }
        },
    },
    plugins: [],
};
export default config;
