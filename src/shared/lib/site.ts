const configured = process.env.SITE_URL;
export const siteOrigin = (() => {
 if (!configured) return "http://localhost:3000";
 const url = new URL(configured);
 if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) throw new Error("SITE_URL debe ser un origen HTTPS");
 return url.origin;
})();
export const indexable = Boolean(configured) && process.env.VERCEL_ENV !== "preview";
