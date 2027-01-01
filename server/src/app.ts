import express, { type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { configDotenv } from "dotenv";
import mainRoutes from "./routes/main.routes.js";
import path from "node:path";
import http from "node:http";
import { Server } from "socket.io";
import socketAuthMiddleware from "./middlewares/socket.middleware.js";
import mainSocket from "./socket/main.socket.js";
configDotenv();

const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: corsOptions,
});

app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  "/uploads",
  express.static(path.resolve("uploads"), {
    setHeaders: (res: Response) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    },
  }),
);

io.use(socketAuthMiddleware)
mainSocket(io)


app.use("/app", mainRoutes);

export { io };
export default server;
