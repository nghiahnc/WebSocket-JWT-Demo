import { WebSocketServer } from "ws";
import jwt from "jsonwebtoken";
import "dotenv/config";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws, req) => {
    const token = new URL(req.url, "http://localhost")
        .searchParams.get("token");

    try {
        const user = jwt.verify(token, process.env.JWT_SECRET);
        ws.user = user;
        ws.send("Connected Authenticated");
    } catch {
        ws.close(1008, "Unauthorized");
        return;
    }

    ws.on("message", msg => {
        ws.send(`${msg}`);
    });
});

console.log("WebSocket running on ws://localhost:8080");
