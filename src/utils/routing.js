export const BASE_URL = import.meta.env.BASE_URL;

export function routeUrl(pathname = "/") {
  return `${BASE_URL}${String(pathname).replace(/^\/+/, "")}`;
}

export function routePath(pathname = location.pathname) {
  const prefix = BASE_URL.replace(/\/$/, "");
  const route = prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))
    ? pathname.slice(prefix.length) || "/"
    : pathname;
  return route.replace(/\/$/, "") || "/";
}
