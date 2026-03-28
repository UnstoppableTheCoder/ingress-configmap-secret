import express, { type Request, type Response } from "express";
import dotenv from "dotenv";
dotenv.config({
  path: "/etc/secret-volume/.env",
});

const app = express();
const {
  PORT,
  NODE_ENV,
  USERNAME: username,
  PASSWORD: password,
  DATABASE_URL,
  MESSAGE,
} = process.env;

console.log("PORT: ", PORT);
console.log("NODE_ENV: ", NODE_ENV);
console.log("Username: ", username);
console.log("Password: ", password);
console.log("DATABASE_URL: ", DATABASE_URL);
console.log("MESSAGE: ", MESSAGE);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ port: PORT, node_env: NODE_ENV });
});

app.get("/users", (req: Request, res: Response) => {
  res.status(200).json({ username, password });
});

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ message: "Up and Running" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
