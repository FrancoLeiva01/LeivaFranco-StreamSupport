const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Productos y categorías ahora están hardcodeados en Front/src/data/productos.ts
// (después se migran a PocketBase).
app.use("/usuarios", require("./routes/userRoutes"));

app.listen(PORT, () => {
  console.log("server running on port " + PORT);
});
