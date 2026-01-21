import app from "./src/app.js"; // <- .js required for ES Modules

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
