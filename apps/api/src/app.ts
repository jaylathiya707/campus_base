import { createServer, type Server as HttpServer } from "node:http";
import express, { type Express, type Request, type Response } from "express";
import { Server as SocketIOServer } from "socket.io";

export interface AppRuntime {
  app: Express;
  httpServer: HttpServer;
  io: SocketIOServer;
}

/**
 * Creates the Express HTTP application and attaches a Socket.IO server instance.
 */
export function createApp(): AppRuntime {
  const app = express();
  app.use(express.json());

  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({
      status: "ok",
      service: "@campusbase/api"
    });
  });

  const httpServer = createServer(app);
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
      credentials: true
    }
  });

  return { app, httpServer, io };
}
