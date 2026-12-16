
import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, () => {
  console.log(
    `Inventory API running at http://localhost:${env.PORT}`,
  );

  console.log(`Environment: ${env.NODE_ENV}`);
});

const shutdown = (signal: string) => {
  console.log(`${signal} received. Closing server...`);

  server.close((error) => {
    if (error) {
      console.error("Server shutdown failed:", error);
      process.exitCode = 1;
      return;
    }

    console.log("HTTP server closed successfully.");
    process.exitCode = 0;
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
