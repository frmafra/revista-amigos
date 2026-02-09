const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const router = express.Router();

const ADMIN_USER = process.env.ADMIN_USER || "mafra";
const ADMIN_PASS = process.env.ADMIN_PASS || "troque_essa_senha";

function requireAuth(req, res, next) {
  const token = req.cookies.admin_token;
  if (token === `${ADMIN_USER}:${ADMIN_PASS}`) return next();
  return res.redirect("/admin/login");
}

router.get("/login", (req, res) => {
  res.render("admin_login", { error: null });
});

router.post("/login", (req, res) => {
  const { user, pass } = req.body;
  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    res.cookie("admin_token", `${ADMIN_USER}:${ADMIN_PASS}`, {
      httpOnly: true,
      sameSite: "lax"
    });
    return res.redirect("/admin");
  }
  res.render("admin_login", { error: "Usuário ou senha inválidos." });
});

router.get("/", requireAuth, (req, res) => {
  res.render("admin_home", { uploaded: null });
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^\w.\-]/g, "_");
    cb(null, `${Date.now()}_${safe}`);
  }
});
const upload = multer({ storage });

router.post("/upload", requireAuth, upload.single("image"), (req, res) => {
  res.render("admin_home", { uploaded: `/uploads/${req.file.filename}` });
});

router.post("/save", requireAuth, (req, res) => {
  const { edition, week, title, subtitle, coverImage, altText, md } = req.body;

  const base = path.join(__dirname, "..", "content", "edicoes", String(edition));
  if (!fs.existsSync(base)) fs.mkdirSync(base, { recursive: true });

  fs.writeFileSync(path.join(base, `semana_${week}.md`), md || "", "utf-8");

  const meta = {
    title: title || "",
    subtitle: subtitle || "",
    coverImage: coverImage || "",
    altText: altText || "",
    updatedAt: new Date().toISOString()
  };

  fs.writeFileSync(
    path.join(base, `semana_${week}.json`),
    JSON.stringify(meta, null, 2),
    "utf-8"
  );

  res.redirect(`/edicao/${edition}/semana/${week}`);
});

module.exports = router;
