const express = require("express");
const path = require("path");
const helmet = require("helmet");
const compression = require("compression");
const cookieParser = require("cookie-parser");

const portal = require("./routes/portal");
const admin = require("./routes/admin");

const app = express();

// Segurança: bind só no localhost
const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 6408;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/public", express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use("/", portal);
app.use("/admin", admin);

app.listen(PORT, HOST, () => {
  console.log(`✅ Revista de Amigos em http://${HOST}:${PORT}`);
});
