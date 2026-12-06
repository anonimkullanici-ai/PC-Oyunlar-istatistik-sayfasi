/* GameScope – statik veri katmanı.
   Kurallar:
   - Her istatistik {v, n, t, src, url, d} taşır. t: "official" | "measured" | "estimate".
   - Bilinmeyen alan null kalır ve arayüzde "Veri bulunamadı" görünür. Rakam uydurmayın.
   - Yeni veri eklemek için ilgili oyunun players/downloads/popularity alanını doldurun
     ve META.updated tarihini güncelleyin. */
const META = { updated: "2026-12-06", note: "Elle derlendi; canlı doğrulama yapılmadı." };
const NA = "Veri bulunamadı";
const TYPES = {
  official: "Resmî veri",
  measured: "Bağımsız ölçüm",
  estimate: "Tahmin"
};
const LABELS = { popularity: "Popülerlik", players: "Eşzamanlı oyuncu zirvesi", downloads: "Satış / indirme (ayrı metrikler)" };

const GAMES = [
  { id: "cs2", name: "Counter-Strike 2", dev: "Valve", year: 2023, platforms: ["Steam"], cat: "Nişancı",
    popularity: null,
    players: { v: "Yaklaşık 1,8 milyon (tüm zamanların Steam zirvesi; anlık sayı değildir)", n: 1800000, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/730/charts/", d: "2025 zirvesi" },
    downloads: null },
  { id: "bg3", name: "Baldur's Gate 3", dev: "Larian Studios", year: 2023, platforms: ["Steam", "GOG"], cat: "RPG",
    popularity: null,
    players: { v: "875.343 (tüm zamanların Steam zirvesi; anlık sayı değildir)", n: 875343, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1086940/charts/", d: "Ağustos 2023" },
    downloads: null },
  { id: "elden", name: "Elden Ring", dev: "FromSoftware", year: 2022, platforms: ["Steam"], cat: "Aksiyon RPG",
    popularity: null, players: null,
    downloads: { v: "25+ milyon kopya satışı", n: 25000000, t: "official", src: "Bandai Namco / FromSoftware açıklaması", url: "", d: "2024", scope: "Kopya satışıdır; indirme sayısı değildir." } },
  { id: "fortnite", name: "Fortnite", dev: "Epic Games", year: 2017, platforms: ["Epic Games"], cat: "Battle royale",
    popularity: null, players: null, downloads: null },
  { id: "minecraft", name: "Minecraft", dev: "Mojang Studios", year: 2011, platforms: ["Xbox"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: null,
    downloads: { v: "300+ milyon kopya satışı", n: 300000000, t: "official", src: "Mojang Studios / Xbox açıklaması", url: "https://www.minecraft.net", d: "Ekim 2023", scope: "Tüm Minecraft sürümleri için açıklanan satış; PC indirmesi değildir." } },
  { id: "valorant", name: "VALORANT", dev: "Riot Games", year: 2020, platforms: ["Riot"], cat: "Nişancı",
    popularity: null, players: null, downloads: null },
  { id: "lol", name: "League of Legends", dev: "Riot Games", year: 2009, platforms: ["Riot"], cat: "MOBA",
    popularity: null, players: null, downloads: null },
  { id: "ow2", name: "Overwatch 2", dev: "Blizzard Entertainment", year: 2022, platforms: ["Battle.net", "Steam"], cat: "Nişancı",
    popularity: null, players: null, downloads: null },
  { id: "d4", name: "Diablo IV", dev: "Blizzard Entertainment", year: 2023, platforms: ["Battle.net", "Steam"], cat: "Aksiyon RPG",
    popularity: null, players: null, downloads: null },
  { id: "apex", name: "Apex Legends", dev: "Respawn Entertainment", year: 2019, platforms: ["EA", "Steam"], cat: "Battle royale",
    popularity: null, players: null, downloads: null },
  { id: "fc", name: "EA SPORTS FC", dev: "EA Vancouver / EA Romania", year: null, platforms: ["EA", "Steam"], cat: "Spor",
    popularity: null, players: null, downloads: null },
  { id: "r6", name: "Tom Clancy's Rainbow Six Siege", dev: "Ubisoft Montreal", year: 2015, platforms: ["Ubisoft", "Steam"], cat: "Nişancı",
    popularity: null, players: null, downloads: null },
  { id: "gtav", name: "Grand Theft Auto V", dev: "Rockstar North", year: 2013, platforms: ["Rockstar", "Steam", "Epic Games"], cat: "Aksiyon macera",
    popularity: null, players: null, downloads: null },
  { id: "rdr2", name: "Red Dead Redemption 2", dev: "Rockstar Games", year: 2018, platforms: ["Rockstar", "Steam", "Epic Games"], cat: "Aksiyon macera",
    popularity: null, players: null, downloads: null },
  { id: "cp77", name: "Cyberpunk 2077", dev: "CD PROJEKT RED", year: 2020, platforms: ["GOG", "Steam", "Epic Games"], cat: "Aksiyon RPG",
    popularity: null, players: null,
    downloads: { v: "25+ milyon kopya satışı", n: 25000000, t: "official", src: "CD PROJEKT RED açıklaması", url: "https://www.cyberpunk.net", d: "2023", scope: "Kopya satışıdır; indirme sayısı değildir." } },
  { id: "celeste", name: "Celeste", dev: "Maddy Makes Games", year: 2018, platforms: ["itch.io", "Steam"], cat: "Platform",
    popularity: null, players: null, downloads: null },

  { id: "dota2", name: "Dota 2", dev: "Valve", year: 2013, platforms: ["Steam"], cat: "MOBA",
    popularity: null, players: { v: "1.295.114 (tüm zamanların Steam zirvesi)", n: 1295114, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/570/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "pubg", name: "PUBG: BATTLEGROUNDS", dev: "KRAFTON", year: 2017, platforms: ["Steam"], cat: "Battle royale",
    popularity: null, players: { v: "3.257.248 (tüm zamanların Steam zirvesi)", n: 3257248, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/578080/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "palworld", name: "Palworld", dev: "Pocketpair", year: 2024, platforms: ["Steam", "Xbox"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "2.101.867 (tüm zamanların Steam zirvesi)", n: 2101867, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1623730/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "mhwilds", name: "Monster Hunter Wilds", dev: "CAPCOM", year: 2025, platforms: ["Steam"], cat: "Aksiyon RPG",
    popularity: null, players: { v: "1.384.608 (tüm zamanların Steam zirvesi)", n: 1384608, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/2246340/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "lostark", name: "Lost Ark", dev: "Smilegate RPG", year: 2022, platforms: ["Steam"], cat: "RPG",
    popularity: null, players: { v: "1.325.305 (tüm zamanların Steam zirvesi)", n: 1325305, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1599340/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "newworld", name: "New World: Aeternum", dev: "Amazon Games", year: 2021, platforms: ["Steam"], cat: "RPG",
    popularity: null, players: { v: "913.634 (tüm zamanların Steam zirvesi)", n: 913634, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1063730/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "bf6", name: "Battlefield 6", dev: "Battlefield Studios", year: 2025, platforms: ["Steam", "EA"], cat: "Nişancı",
    popularity: null, players: { v: "747.440 (tüm zamanların Steam zirvesi)", n: 747440, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/charts/?category=0&sort=peak", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "ggd", name: "Goose Goose Duck", dev: "Gaggle Studios", year: 2021, platforms: ["Steam"], cat: "Aksiyon macera",
    popularity: null, players: { v: "702.845 (tüm zamanların Steam zirvesi)", n: 702845, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1568590/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "marvelrivals", name: "Marvel Rivals", dev: "NetEase Games", year: 2024, platforms: ["Steam"], cat: "Nişancı",
    popularity: null, players: { v: "644.269 (tüm zamanların Steam zirvesi)", n: 644269, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/2767030/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "bmw", name: "Black Myth: Wukong", dev: "Game Science", year: 2024, platforms: ["Steam", "Epic Games"], cat: "Aksiyon RPG",
    popularity: null, players: { v: "2.415.714 (tüm zamanların Steam zirvesi)", n: 2415714, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/2358720/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "hogwarts", name: "Hogwarts Legacy", dev: "Avalanche Software", year: 2023, platforms: ["Steam", "Epic Games"], cat: "Aksiyon RPG",
    popularity: null, players: { v: "879.308 (tüm zamanların Steam zirvesi)", n: 879308, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/990080/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "phantomzero", name: "Phantom Blade Zero", dev: "S-GAME", year: 2026, platforms: ["Steam"], cat: "Aksiyon RPG",
    popularity: null, players: { v: "833.921 (tüm zamanların Steam zirvesi)", n: 833921, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/charts/?sort=peak", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "poe2", name: "Path of Exile 2", dev: "Grinding Gear Games", year: 2024, platforms: ["Steam"], cat: "Aksiyon RPG",
    popularity: null, players: { v: "578.569 (tüm zamanların Steam zirvesi)", n: 578569, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/2694490/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "sts2", name: "Slay the Spire 2", dev: "Mega Crit", year: 2026, platforms: ["Steam"], cat: "RPG",
    popularity: null, players: { v: "574.638 (tüm zamanların Steam zirvesi)", n: 574638, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/charts/?sort=peak", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "valheim", name: "Valheim", dev: "Iron Gate Studio", year: 2021, platforms: ["Steam"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "502.387 (tüm zamanların Steam zirvesi)", n: 502387, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/892970/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "terraria", name: "Terraria", dev: "Re-Logic", year: 2011, platforms: ["Steam", "GOG"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "486.918 (tüm zamanların Steam zirvesi)", n: 486918, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/105600/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "cod", name: "Call of Duty", dev: "Activision", year: 2022, platforms: ["Steam", "Xbox"], cat: "Nişancı",
    popularity: null, players: { v: "488.897 (tüm zamanların Steam zirvesi; Call of Duty HQ)", n: 488897, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1938090/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "silksong", name: "Hollow Knight: Silksong", dev: "Team Cherry", year: 2025, platforms: ["Steam", "GOG"], cat: "Platform",
    popularity: null, players: { v: "587.150 (tüm zamanların Steam zirvesi)", n: 587150, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1030300/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "thefinals", name: "THE FINALS", dev: "Embark Studios", year: 2023, platforms: ["Steam"], cat: "Nişancı",
    popularity: null, players: { v: "242.619 (tüm zamanların Steam zirvesi)", n: 242619, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/2073850/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "lethal", name: "Lethal Company", dev: "Zeekerss", year: 2023, platforms: ["Steam"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "240.817 (tüm zamanların Steam zirvesi)", n: 240817, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1966720/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "oncehuman", name: "Once Human", dev: "Starry Studio", year: 2024, platforms: ["Steam"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "231.668 (tüm zamanların Steam zirvesi)", n: 231668, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/2139460/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "mhrise", name: "Monster Hunter Rise", dev: "CAPCOM", year: 2022, platforms: ["Steam"], cat: "Aksiyon RPG",
    popularity: null, players: { v: "231.360 (tüm zamanların Steam zirvesi)", n: 231360, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/1446780/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "poe", name: "Path of Exile", dev: "Grinding Gear Games", year: 2013, platforms: ["Steam"], cat: "Aksiyon RPG",
    popularity: null, players: { v: "229.337 (tüm zamanların Steam zirvesi)", n: 229337, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/238960/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "nomanssky", name: "No Man's Sky", dev: "Hello Games", year: 2016, platforms: ["Steam"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "212.613 (tüm zamanların Steam zirvesi)", n: 212613, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/275850/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "tf2", name: "Team Fortress 2", dev: "Valve", year: 2007, platforms: ["Steam"], cat: "Nişancı",
    popularity: null, players: { v: "253.997 (tüm zamanların Steam zirvesi)", n: 253997, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/440/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "rust", name: "Rust", dev: "Facepunch Studios", year: 2018, platforms: ["Steam"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "262.284 (tüm zamanların Steam zirvesi)", n: 262284, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/252490/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "warframe", name: "Warframe", dev: "Digital Extremes", year: 2013, platforms: ["Steam"], cat: "Aksiyon",
    popularity: null, players: null, downloads: null },
  { id: "stardew", name: "Stardew Valley", dev: "ConcernedApe", year: 2016, platforms: ["Steam", "GOG"], cat: "Hayatta kalma / Sandbox",
    popularity: null, players: { v: "236.614 (tüm zamanların Steam zirvesi)", n: 236614, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/app/413150/charts/", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "warthunder", name: "War Thunder", dev: "Gaijin Entertainment", year: 2013, platforms: ["Steam"], cat: "Aksiyon",
    popularity: null, players: null, downloads: null },
  { id: "deadlock", name: "Deadlock", dev: "Valve", year: 2024, platforms: ["Steam"], cat: "Nişancı",
    popularity: null, players: { v: "303.347 (tüm zamanların Steam zirvesi)", n: 303347, t: "measured", src: "SteamDB · yalnızca Steam", url: "https://steamdb.info/charts/?sort=peak", d: "6 Aralık 2026 kontrolü" }, downloads: null },
  { id: "amongus", name: "Among Us", dev: "Innersloth", year: 2018, platforms: ["Steam", "Epic Games"], cat: "Aksiyon macera",
    popularity: null, players: null, downloads: null },
  { id: "forza5", name: "Forza Horizon 5", dev: "Playground Games", year: 2021, platforms: ["Steam", "Xbox"], cat: "Spor",
    popularity: null, players: null, downloads: null },
  { id: "hades", name: "Hades", dev: "Supergiant Games", year: 2020, platforms: ["Steam", "Epic Games"], cat: "Aksiyon",
    popularity: null, players: null, downloads: null },
  { id: "witcher3", name: "The Witcher 3: Wild Hunt", dev: "CD PROJEKT RED", year: 2015, platforms: ["Steam", "GOG", "Epic Games"], cat: "RPG",
    popularity: null, players: null, downloads: null }
];

const PLATFORMS = ["Steam", "Epic Games", "Xbox", "Riot", "Battle.net", "EA", "Ubisoft", "Rockstar", "GOG", "itch.io"];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function statRow(label, s) {
  if (!s) return `<div class="stat none"><dt>${label}</dt><dd class="na">${NA}</dd></div>`;
  return `<div class="stat ${s.t}"><dt>${label} · <span class="${s.t}">${TYPES[s.t]}</span></dt>
    <dd>${esc(s.v)}<br><small>${esc(s.src)}, ${esc(s.d)}</small>${s.scope ? `<small class="scope">${esc(s.scope)}</small>` : ""}</dd></div>`;
}

function card(g) {
  return `<button class="card" data-id="${g.id}" aria-label="${esc(g.name)} ayrıntıları">
    <div><h3>${esc(g.name)}</h3><p class="sub">${esc(g.dev)} · ${g.year ?? "Çıkış yılı bulunamadı"}</p></div>
    <div class="chips">${g.platforms.map(p => `<span class="chip">${esc(p)}</span>`).join("")}<span class="chip">${esc(g.cat)}</span></div>
    <dl class="stats">${Object.keys(LABELS).map(k => statRow(LABELS[k], g[k])).join("")}</dl>
  </button>`;
}

function detail(label, s) {
  if (!s) return `<div class="d"><h4>${label}</h4><div class="val na">${NA}</div><p>Bu metrik için doğrulanabilir bir kaynak eklenmedi.</p></div>`;
  const link = s.url ? `<p>Bağlantı: <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.url)}</a></p>` : `<p>Doğrudan bağlantı eklenmedi.</p>`;
  return `<div class="d"><h4>${label}</h4><div class="val">${esc(s.v)}</div>
    <p><span class="badge ${s.t}">${TYPES[s.t]}</span></p>
    <p>Kaynak: ${esc(s.src)}</p><p>Veri tarihi: ${esc(s.d)}</p>${s.scope ? `<p>${esc(s.scope)}</p>` : ""}${link}</div>`;
}

function openModal(id) {
  const g = GAMES.find(x => x.id === id);
  $("mBody").innerHTML = `<h2 id="mTitle">${esc(g.name)}</h2>
    <p class="sub">${esc(g.dev)} · ${g.year ?? "Çıkış yılı bulunamadı"} · ${esc(g.cat)}</p>
    <div class="chips" style="margin-top:10px">${g.platforms.map(p => `<span class="chip">${esc(p)}</span>`).join("")}</div>
    <div class="detail">${Object.keys(LABELS).map(k => detail(LABELS[k], g[k])).join("")}
    <p class="sub">Veri seti son güncelleme: ${fmtDate(META.updated)}</p></div>`;
  $("modal").hidden = false;
  document.body.style.overflow = "hidden";
  $("close").focus();
  lastFocus = document.querySelector(`.card[data-id="${id}"]`);
}
let lastFocus = null;
function closeModal() {
  $("modal").hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
const fmtDate = iso => new Date(iso + "T00:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

function render() {
  const q = $("q").value.trim().toLocaleLowerCase("tr");
  const p = $("platform").value, c = $("category").value, s = $("sort").value;
  let list = GAMES.filter(g =>
    (!q || (g.name + " " + g.dev).toLocaleLowerCase("tr").includes(q)) &&
    (p === "all" || g.platforms.includes(p)) &&
    (c === "all" || g.cat === c));
  list.sort((a, b) => {
    if (s === "name") return a.name.localeCompare(b.name, "tr");
    const va = s === "year" ? a.year : a[s]?.n, vb = s === "year" ? b.year : b[s]?.n;
    if (va == null && vb == null) return a.name.localeCompare(b.name, "tr");
    if (va == null) return 1;
    if (vb == null) return -1;
    return vb - va;
  });
  $("grid").innerHTML = list.map(card).join("");
  $("empty").hidden = list.length > 0;
  $("count").textContent = `${list.length} oyun listeleniyor`;
}

function init() {
  $("platform").innerHTML = `<option value="all">Tüm platformlar</option>` + PLATFORMS.map(p => `<option>${esc(p)}</option>`).join("");
  const cats = [...new Set(GAMES.map(g => g.cat))].sort((a, b) => a.localeCompare(b, "tr"));
  $("category").innerHTML = `<option value="all">Tüm kategoriler</option>` + cats.map(c => `<option>${esc(c)}</option>`).join("");
  $("meta").textContent = `Veri seti son güncelleme: ${fmtDate(META.updated)}. ${META.note}`;
  ["q", "platform", "category", "sort"].forEach(id => $(id).addEventListener("input", render));
  $("grid").addEventListener("click", e => { const b = e.target.closest(".card"); if (b) openModal(b.dataset.id); });
  $("close").addEventListener("click", closeModal);
  $("modal").addEventListener("click", e => { if (e.target === $("modal")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("modal").hidden) closeModal(); });
  render();
}
init();
