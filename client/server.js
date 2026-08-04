require("dotenv").config();
const express = require("express");
const cors = require("cors");
const contactRoutes = require("./routes/contact");

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5500")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

app.use(cors({
  origin: function(origin, callback){
    // allow tools like curl/Postman (no origin) and any configured origin
    if(!origin || allowedOrigins.includes(origin)){
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  }
}));
app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "portfolio-backend" });
});

app.use("/api/contact", contactRoutes);

// fallback error handler (e.g. CORS rejection)
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: "Server error." });
});

app.listen(PORT, () => {
  console.log(`Portfolio backend running on http://localhost:${PORT}`);
});
