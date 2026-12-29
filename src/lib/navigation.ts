/** Match complete path segments so /platform-other never activates Platform. */
export function navigationState(pathname: string, href: string): "page" | "location" | undefined {
  const path = pathname.replace(/\/$/, "") || "/";
  if (href === "/") return path === "/" ? "page" : undefined;
  if (path === href) return "page";
  if (
    path.startsWith(`${href}/`) ||
    (href === "/company" &&
      ["/contact", "/journal", "/manifesto", "/careers"].some(
        (route) => path === route || path.startsWith(`${route}/`),
      ))
  )
    return "location";
  return undefined;
}
