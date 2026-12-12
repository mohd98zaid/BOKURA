import fs from "node:fs";
import path from "node:path";
import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

export function createApp(options?: { staticDir?: string }): Express {
  const app: Express = express();

  app.disable("x-powered-by");
  if (process.env["TRUST_PROXY"] === "true") {
    app.set("trust proxy", 1);
  }

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });

  app.use(
    pinoHttp({
      logger,
      serializers: {
        req(req) {
          return {
            id: req.id,
            method: req.method,
            url: req.url?.split("?")[0],
          };
        },
        res(res) {
          return {
            statusCode: res.statusCode,
          };
        },
      },
    }),
  );
  const allowedOrigins = new Set<string>(
    [
      process.env["SITE_URL"],
      ...(process.env["CORS_ORIGINS"]?.split(",") ?? []),
    ]
      .map((s) => s?.trim())
      .filter((s): s is string => Boolean(s)),
  );

  app.use(
    cors({
      origin(origin, callback) {
        // Same-origin requests, CLI tools, and health probes omit Origin
        if (!origin) return callback(null, true);
        if (allowedOrigins.has(origin)) return callback(null, true);
        if (
          process.env["NODE_ENV"] !== "production" &&
          /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
        ) {
          return callback(null, true);
        }
        return callback(null, false);
      },
    }),
  );
  app.use(express.json({ limit: "64kb" }));
  app.use(express.urlencoded({ extended: true, limit: "64kb" }));

  app.use("/api", router);

  const staticDir = options?.staticDir ?? process.env["STATIC_PUBLIC_DIR"]?.trim();
  if (staticDir && fs.existsSync(staticDir)) {
    app.use(
      express.static(staticDir, {
        index: "index.html",
        redirect: true,
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          }
        },
      }),
    );

    // Genuine HTTP 404 for unknown routes (no soft-404 catch-all to /)
    app.use((req, res) => {
      if (req.path.startsWith("/api")) {
        res.status(404).json({ ok: false, code: "NOT_FOUND", message: "API route not found." });
        return;
      }
      const isAr = req.path === "/ar" || req.path.startsWith("/ar/");
      const notFoundFile = isAr
        ? path.join(staticDir, "ar", "404", "index.html")
        : path.join(staticDir, "404.html");

      if (fs.existsSync(notFoundFile)) {
        res.status(404).sendFile(notFoundFile);
      } else {
        res.status(404).type("text/plain").send("404 Not Found");
      }
    });
  }

  return app;
}

const app: Express = createApp();

export default app;
