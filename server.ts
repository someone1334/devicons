import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import { serve } from "bun";

const PORT = process.env.PORT || 4000;
const isDev = process.env.NODE_ENV !== "production";

const app = new Hono();

app.use("/icons/*", serveStatic({ root: "./" }));

app.get("/api/hello", (c) => {
  return c.json({
    message: "Hello, world!",
    method: "GET",
  });
});

app.get("/api/icons", async (c) => {
  try {
    const iconsDir = new URL("./icons", import.meta.url);
    const files = Array.from(new Bun.Glob("*.{svg,png}").scanSync(iconsDir.pathname));
    const icons = files.map((file) => ({
      name: file.replace(/\.(svg|png)$/, ""),
      filename: file,
      url: `/icons/${file}`,
    }));
    return c.json(icons);
  } catch (error) {
    return c.json({ error: "Failed to read icons directory" }, 500);
  }
});

if (isDev) {
  console.log(`Starting development server: http://localhost:${PORT}`);

  serve({
    port: PORT,
    async fetch(req) {
      const url = new URL(req.url);

      if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/icons/")) {
        return app.fetch(req);
      }

      return new Response(Bun.file("./frontend/index.html"));
    },
    development: {
      hmr: true,
    },
  });
} else {
  console.log(`Starting production server: http://localhost:${PORT}`);

  app.use("/*", serveStatic({ root: "./dist" }));

  app.get("*", async () => {
    const file = Bun.file("./dist/index.html");
    return new Response(file);
  });
}

export default {
  port: PORT,
  fetch: app.fetch,
};