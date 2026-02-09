const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const router = express.Router();

function readJSON(p) {
  return JSON.parse(fs.readFileSync(p, "utf-8"));
}

function loadPage(edition, week) {
  const base = path.join(__dirname, "..", "content", "edicoes", String(edition));
  const metaPath = path.join(base, `semana_${week}.json`);
  const mdPath = path.join(base, `semana_${week}.md`);
  const meta = readJSON(metaPath);
  const md = fs.readFileSync(mdPath, "utf-8");
  return { meta, html: marked.parse(md) };
}

router.get("/", (req, res) => {
  res.render("home", { title: "Revista de Amigos" });
});

router.get("/edicao/:n", (req, res) => {
  const n = req.params.n;
  res.render("edicao", { edition: n });
});

router.get("/edicao/:n/semana/:w", (req, res) => {
  const { n, w } = req.params;
  const page = loadPage(n, w);
  res.render("pagina", {
    edition: n,
    week: w,
    meta: page.meta,
    contentHtml: page.html
  });
});

module.exports = router;
