import dotenv from "dotenv";
dotenv.config();
import { db } from "@repo/db/client";

export default async function Home() {
  const users = await db.user.findFirst();
  return (
    <div>
      {users?.username}
      {users?.password}
    </div>
  )
}