import express from "express";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
const requestTimer = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${duration}ms`);
  });

  next();
};

app.use(requestTimer);

app.use(express.static("public"));

app.get("/", (req, res) => {
  const filePath = path.join(
    process.cwd(),
    "public",
    "index.html"
  );

  res.sendFile(filePath);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 