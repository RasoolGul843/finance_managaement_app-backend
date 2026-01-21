import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json("Welcome to Finance Management App Backend");
});

export default app;
