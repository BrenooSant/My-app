/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*", "./components/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {fontFamily: {
        poppinsExtraLight: ["Poppins_200ExtraLight"],
        poppins: ["Poppins_400Regular"],
        poppinsMedium: ["Poppins_500Medium"],
        poppinsSemi: ["Poppins_600SemiBold"],
        poppinsBold: ["Poppins_700Bold"],
      },},
  },
  plugins: [],
}