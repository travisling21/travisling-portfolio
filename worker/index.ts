import { Hono } from "hono";

type Bindings = {
  ASSETS: Fetcher;
};

const app = new Hono<{ Bindings: Bindings }>();

// API routes
app.get("/api/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/contact-info", (c) => {
  return c.json({
    email: "travisling@outlook.com",
    linkedin: "https://linkedin.com/in/travis",
    credly: "https://credly.com/users/travis-ling",
    location: "Kingsport, TN",
  });
});

// Serve static assets for all other routes
app.get("*", async (c) => {
  return c.env.ASSETS.fetch(c.req.raw);
});

export default app;
