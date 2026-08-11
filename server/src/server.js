import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";

const startServer = async () => {
  await connectDB();

  app.listen(env.port, () => {
    console.log("");
    console.log("========================================");
    console.log("   ONLINE PROCTORING SYSTEM");
    console.log("========================================");
    console.log(`🚀 Server: http://localhost:${env.port}`);
    console.log(`❤️  Health: http://localhost:${env.port}/api/health`);
    console.log(`🌐 Environment: ${env.nodeEnv}`);
    console.log("========================================");
    console.log("");
  });
};

startServer().catch((error) => {
  console.error("❌ Server startup failed");
  console.error(error);
  process.exit(1);
});