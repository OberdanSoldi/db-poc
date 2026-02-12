import { Elysia } from "elysia";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL!);

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .get("/db", async () => {
    try {
      const [{ now }] = await sql`SELECT NOW()`;
      return { status: "success", timestamp: now };
    } catch (error) {
      return { status: "error", message: String(error) };
    }
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
