import dotenv from "dotenv";
dotenv.config();
import { WebSocketServer } from "ws";
import { db } from "@repo/db/client";

const server = new WebSocketServer({
    port: 3001
})

server.on("connection", async (socket) => {
    const res = await db.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random().toString()
        }
    })

    console.log(res);

    socket.send("Hi there,  from web socket server");
})
