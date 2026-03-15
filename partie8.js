const get = (obj, path, def) => path.split('.').reduce((acc, k) => acc?.[k], obj) ?? def;
const cfg = { api: { host: "localhost", port: 3000 } };
console.log(get(cfg, "api.port", 80)); 
console.log(get(cfg, "db.port", 5432)); 
const normalizeNom = s => s.trim().replace(/\s+/g, ' ').toLowerCase();
console.log(normalizeNom("  Jean  Dupont "), normalizeNom("  Jean  Dupont ")); 