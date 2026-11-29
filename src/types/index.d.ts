/**
 * Global Ambient Type Declarations for AIMWEAR
 */

declare namespace NodeJS {
  interface ProcessEnv {
    readonly NODE_ENV: "development" | "production" | "test";
  }
}
