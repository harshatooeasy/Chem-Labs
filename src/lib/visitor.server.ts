import { getCookie, setCookie, setResponseHeader } from "@tanstack/react-start/server";
export async function visitorHash(create: boolean) {
  setResponseHeader("Cache-Control", "private, no-store");
  let token = getCookie("chemlab-visitor");
  if (token && !/^[a-f0-9-]{72}$/.test(token)) token = undefined;
  if (!token && create) {
    token = crypto.randomUUID() + crypto.randomUUID();
    setCookie("chemlab-visitor", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  if (!token) return null;
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
