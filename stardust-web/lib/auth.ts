export const AUTH_COOKIE = "sd_auth";

export function dashboardPassword(): string {
  return process.env.DASHBOARD_PASSWORD || "stardust";
}

/** Hash the password into the cookie token (sha-256 hex). Works in node + edge. */
export async function expectedToken(): Promise<string> {
  const data = new TextEncoder().encode("stardust::" + dashboardPassword());
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
