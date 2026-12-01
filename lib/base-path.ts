// The custom domain serves public media from the site root.
export const basePath = "";

export function withBasePath(pathname: string): string {
  return `${basePath}${pathname}`;
}
