import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { db } from "@repo/db/client";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hi there ")
})

app.post("/signup", async (req, res) => {
    const { username, password } = req.body;

    const createdUser = await db.user.create({
        data: {
            username,
            password
        }
    })

    return res.status(200).json({
        success: true,
        message: "User created successfully"
    })
})

app.listen(3000, () => {
    console.log(`Server is running at port ${3000}`)
});
