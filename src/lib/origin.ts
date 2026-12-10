import { site } from "@/content/site";

function isLocalHost(host: string) {
  return /^localhost(?::\d+)?$/.test(host) || /^127\.0\.0\.1(?::\d+)?$/.test(host);
}

export function isAllowedSubmissionOrigin(request: Request): boolean {
  const source = request.headers.get("origin") ?? request.headers.get("referer");
  if (!source) {
    return false;
  }

  let sourceHost = "";
  try {
    sourceHost = new URL(source).host.toLowerCase();
  } catch {
    return false;
  }

  const headerHost = (request.headers.get("host") ?? "").toLowerCase();
  let urlHost = "";
  try {
    urlHost = new URL(request.url).host.toLowerCase();
  } catch {
    urlHost = "";
  }

  if (sourceHost !== headerHost && sourceHost !== urlHost) {
    return false;
  }

  let siteHost = "";
  try {
    siteHost = new URL(site.url).host.toLowerCase();
  } catch {
    return false;
  }

  if (sourceHost === siteHost) {
    return true;
  }

  return process.env.NODE_ENV !== "production" && isLocalHost(sourceHost);
}
