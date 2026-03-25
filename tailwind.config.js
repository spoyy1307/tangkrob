// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // กวาดไฟล์ทั้งหมดใน app และ components เพื่อหา className
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // ดึงมาจากไฟล์ theme.css ในรูปของคุณ
        background: "#f8fafc",
        foreground: "#0f172a",
        primary: {
          DEFAULT: "#059669", // สีเขียว Emerald หลัก
          foreground: "#ffffff",
        },
        slate: {
          50: "#f8fafc",
          200: "#e2e8f0",
          900: "#0f172a",
        },
      },
      fontFamily: {
        // ตั้งชื่อฟอนต์สำหรับเรียกใช้ในแอป
        kanit: ["Kanit-Regular"],
      },
    },
  },
  plugins: [],
};