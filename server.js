import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/isl_clips", express.static(path.join(__dirname, "public/isl_clips")));

app.post("/api/logCaption", (req, res) => {
  console.log("Caption:", req.body);
  res.json({ status: "ok" });
});

app.post("/api/studentMessage", (req, res) => {
  console.log("Student:", req.body);
  res.json({ status: "ok" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
