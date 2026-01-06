/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
  },
};

export default nextConfig;

// Note: PWA configuration with next-pwa can be enabled once dependencies are resolved:
// import withPWAInit from "next-pwa";
// const withPWA = withPWAInit({
//   dest: "public",
//   disable: process.env.NODE_ENV === "development",
//   register: true,
//   skipWaiting: true,
// });
// export default withPWA(nextConfig);
