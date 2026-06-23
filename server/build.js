/* Build step: produce content-hashed, CDN-bustable assets so each deploy serves
   brand-new URLs (Cloudflare caches our JS/CSS aggressively regardless of origin
   headers). Outputs bundle-<hash>.js + app-<hash>.css and writes index.html from
   index.template.html with those names. React UMD is vendored locally (the design
   system bundle expects a global React). */
const esbuild = require("esbuild");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const pub = path.join(__dirname, "public");
const vendor = path.join(pub, "vendor");
const hash = (buf) => crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10);

function copy(from, to) { fs.copyFileSync(from, to); console.log("[build] vendored", path.basename(to)); }

// clean previous hashed outputs
for (const f of fs.readdirSync(pub)) {
  if (/^bundle-[A-Za-z0-9]+\.js$/.test(f) || /^app-[A-Za-z0-9]+\.css$/.test(f) || f === "bundle.js") fs.rmSync(path.join(pub, f));
}

// 1) self-host React UMD (production)
const reactDir = path.dirname(require.resolve("react/package.json"));
const reactDomDir = path.dirname(require.resolve("react-dom/package.json"));
copy(path.join(reactDir, "umd/react.production.min.js"), path.join(vendor, "react.production.min.js"));
copy(path.join(reactDomDir, "umd/react-dom.production.min.js"), path.join(vendor, "react-dom.production.min.js"));

// 2) transpile + minify the SPA, content-hashed filename (React stays a global)
const built = esbuild.buildSync({
  entryPoints: [path.join(pub, "app.jsx")],
  bundle: true, minify: true, format: "iife", target: ["es2018"], jsx: "transform",
  entryNames: "bundle-[hash]", outdir: pub, metafile: true, logLevel: "info",
});
const bundleFile = path.basename(Object.keys(built.metafile.outputs).find((f) => f.endsWith(".js")));

// 3) hash app.css → app-<hash>.css
const css = fs.readFileSync(path.join(pub, "app.css"));
const cssFile = `app-${hash(css)}.css`;
fs.writeFileSync(path.join(pub, cssFile), css);

// 4) render index.html from the template with the hashed asset URLs
const tpl = fs.readFileSync(path.join(pub, "index.template.html"), "utf8");
fs.writeFileSync(path.join(pub, "index.html"),
  tpl.replace("{{BUNDLE}}", "/" + bundleFile).replace("{{APPCSS}}", "/" + cssFile));

console.log(`[build] index.html -> ${bundleFile}, ${cssFile}`);
