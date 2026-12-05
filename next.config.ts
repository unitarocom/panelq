import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

const localIPv4Addresses = Object.values(networkInterfaces())
  .flat()
  .filter((network) => network?.family === "IPv4")
  .map((network) => network?.address)
  .filter((address): address is string => Boolean(address));

const nextConfig: NextConfig = {
  allowedDevOrigins: [...new Set(["localhost", "127.0.0.1", ...localIPv4Addresses])],
  cacheComponents: true,
};

export default nextConfig;
