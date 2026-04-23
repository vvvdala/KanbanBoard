import dotenv from "dotenv";
import express from "express";
import router from "./router/index.js";
import { setupDb } from "./db_setup.js";
import { Server } from "socket.io";
import { createServer } from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorMiddleware from "./middlewares/error-middleware.js";
import { registerSocketHandlers } from "./socket/handlers.js";

dotenv.config();
setupDb();

const PORT = process.env.PORT || 5000;
const app = express();

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
});

app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL,
  }),
);
app.use(cookieParser());
app.use(express.json());
app.use("/api", router);
app.use(errorMiddleware);

registerSocketHandlers(io);

async function start() {
  try {
    httpServer.listen(PORT, () => {
      console.log(`Server listening on port = ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}

start();
