const express = require("express");
const cors = require("cors");

const productsRoutes = require("./routes/cars.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/cars", productsRoutes);

app.use((err, req, res, next) => {
  console.error("API ERROR:", err);            
  console.error(err.stack || "");
  res.status(500).json({ error: err.message || "Internal Server Error" });
});



app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});


