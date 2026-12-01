export function getAuthRedirectUrl(nextPath = "/"): string {
  const safeNext = nextPath.startsWith("/") ? nextPath : "/";
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`;
    }
    return `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`;
  }
  return `https://www.sarjomexam.in/auth/callback?next=${encodeURIComponent(safeNext)}`;
}