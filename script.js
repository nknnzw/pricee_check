var CATS = {
    berat: { label: "Berat", units: { g: 1, kg: 1000, ons: 100 }, def: "g", per: 100, perL: "100 g", base: "g" },
    volume: { label: "Volume", units: { ml: 1, L: 1000 }, def: "ml", per: 100, perL: "100 ml", base: "ml" },
    jumlah: { label: "Jumlah", units: { pcs: 1, lembar: 1, butir: 1, lusin: 12 }, def: "pcs", per: 1, perL: "1 buah", base: "buah" },
    panjang: { label: "Panjang", units: { cm: 1, m: 100 }, def: "cm", per: 100, perL: "1 meter", base: "cm" }
};
var cat = "volume", items = [], lastKey = "";
var L = "ABCDEFGH";
function HT(f) { return '<svg class="ht" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" fill="' + (f ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' }
var CV = '<svg class="rb" viewBox="0 0 34 52" aria-hidden="true"><path d="M2 0H32V46L17 36L2 46Z"/><use href="#cl" x="6" y="6" width="22" height="22"/></svg>';
function blank(i) { return { name: "Pilihan " + L[i % 8], price: "", packs: "1", size: "", unit: CATS[cat].def, promo: "none", pv: "", pn: "2", pm: "1" } }
function demo() {
    cat = "volume"; items = [
        { name: "Botol 1 L", price: "19500", packs: "1", size: "1", unit: "L", promo: "none", pv: "", pn: "2", pm: "1" },
        { name: "Refill 2 L", price: "36000", packs: "1", size: "2", unit: "L", promo: "none", pv: "", pn: "2", pm: "1" },
        { name: "Botol 1 L, beli 2 gratis 1", price: "19500", packs: "3", size: "1", unit: "L", promo: "bg", pv: "", pn: "2", pm: "1" }]
}
function num(v) { var n = parseFloat(String(v).replace(",", ".")); return isNaN(n) ? 0 : n }
function rp(n) { var d = n < 100 ? (n < 10 ? 2 : 1) : 0; return "Rp " + n.toLocaleString("id-ID", { minimumFractionDigits: 0, maximumFractionDigits: d }) }
function fmt(n) { return n.toLocaleString("id-ID", { maximumFractionDigits: 2 }) }
function eff(it) {
    var p = num(it.price);
    if (it.promo === "pct") return p * (1 - Math.min(100, num(it.pv)) / 100);
    if (it.promo === "off") return Math.max(0, p - num(it.pv));
    if (it.promo === "bg") { var n = Math.max(1, num(it.pn)), m = Math.max(0, num(it.pm)); return p * n / (n + m) }
    return p
}
function drawCats() { var h = ""; for (var k in CATS) h += '<button data-c="' + k + '" aria-pressed="' + (k === cat) + '">' + CATS[k].label + "</button>"; document.getElementById("cats").innerHTML = h; var ks = Object.keys(CATS), ix = ks.indexOf(cat); document.getElementById("pg").style.left = (ix / (ks.length - 1) * 100) + "%"; document.getElementById("pgl").textContent = CATS[cat].label }
function promoFields(it, i) {
    if (it.promo === "pct") return '<div><label>Diskon (%)</label><input data-i="' + i + '" data-k="pv" inputmode="decimal" value="' + it.pv + '" placeholder="mis. 20"></div>';
    if (it.promo === "off") return '<div><label>Potongan harga</label><div class="pre"><span>Rp</span><input data-i="' + i + '" data-k="pv" inputmode="numeric" value="' + it.pv + '" placeholder="mis. 5000"></div></div>';
    if (it.promo === "bg") return '<div class="row"><div><label>Beli</label><input data-i="' + i + '" data-k="pn" inputmode="numeric" value="' + it.pn + '"></div><div><label>Gratis</label><input data-i="' + i + '" data-k="pm" inputmode="numeric" value="' + it.pm + '"></div></div>';
    return ""
}
function drawItems() {
    var c = CATS[cat], h = "";
    items.forEach(function (it, i) {
        var u = dd(i, "unit", Object.keys(c.units).map(function (k) { return [k, k] }), it.unit, "Satuan");
        var pr = dd(i, "promo", [["none", "Tanpa promo"], ["pct", "Diskon %"], ["off", "Potongan Rp"], ["bg", "Beli X gratis Y"]], it.promo, "Promo");
        h += '<div class="it" id="it' + i + '">' + CV + '<div class="top"><i class="tn"></i><input class="nm" data-i="' + i + '" data-k="name" value="' + it.name.replace(/"/g, "&quot;") + '" aria-label="Nama pilihan">' + (items.length > 2 ? '<button class="rm" data-r="' + i + '" aria-label="Hapus pilihan" title="Hapus pilihan">×</button>' : "") + '</div>'
            + '<div><label>Harga yang dibayar</label><div class="pre"><span>Rp</span><input data-i="' + i + '" data-k="price" inputmode="numeric" value="' + it.price + '" placeholder="0"></div></div>'
            + '<div class="row3"><div><label>Jumlah</label><input data-i="' + i + '" data-k="packs" inputmode="decimal" value="' + it.packs + '"></div><div><label>Ukuran per kemasan</label><input data-i="' + i + '" data-k="size" inputmode="decimal" value="' + it.size + '" placeholder="0"></div><div><label>Satuan</label>' + u + '</div></div>'
            + '<div><label>Promo</label>' + pr + '</div>' + promoFields(it, i) + '</div>'
    });
    document.getElementById("items").innerHTML = h
}
var done = false;
function emp(t, sub) { return '<div class="empty"><div class="px">' + t + '</div>' + sub + '</div>' }
function showEmpty() { var r = document.getElementById("res"); done = false; lastKey = ""; r.className = ""; r.innerHTML = emp("belum ada data", "Isi harga dan ukuran, lalu klik Cek harga.") }
function stale() { if (done) document.getElementById("res").classList.add("stale") }
function check() {
    var c = CATS[cat], rows = [];
    items.forEach(function (it, i) {
        var p = eff(it), q = num(it.packs) * num(it.size) * c.units[it.unit];
        if (num(it.price) > 0 && q > 0) rows.push({ name: it.name || "Pilihan " + L[i % 8], pay: p, q: q, u: p / q * c.per, i: i })
    });
    var res = document.getElementById("res");
    document.querySelectorAll(".it").forEach(function (e) { e.classList.remove("win") });
    if (rows.length < 2) { var any = items.some(function (it) { return num(it.price) > 0 || num(it.size) > 0 }); if (!any) { showEmpty(); return } lastKey = ""; done = true; res.className = ""; res.innerHTML = emp("data belum lengkap", "Isi harga dan ukuran minimal dua pilihan, lalu klik Cek harga lagi."); return }
    rows.sort(function (a, b) { return a.u - b.u });
    var w = rows[0], last = rows[rows.length - 1], tie = last.u - w.u < 1e-9;
    document.getElementById("it" + w.i).classList.add("win");
    var h;
    if (tie) h = '<div class="tag">' + CV + '<small>Hasil</small><div class="big">Harganya sama persis</div><small>' + rp(w.u) + " per " + c.perL + "</small></div>";
    else {
        var sv = Math.round((1 - w.u / last.u) * 100);
        h = '<div class="tag">' + CV + '<small>Paling murah</small><div class="big">' + w.name + '</div><div class="big">' + rp(w.u) + ' <span style="font-size:.5em;font-weight:500">per ' + c.perL + '</span></div><small>Lebih hemat ' + sv + "% dibanding " + last.name + " (" + rp(last.u) + " per " + c.perL + ")</small></div>"
    }
    h += '<div class="rk">';
    rows.forEach(function (r, k) {
        var more = k === 0 ? "" : "+" + Math.round((r.u / w.u - 1) * 100) + "% lebih mahal";
        h += '<div class="r' + (k === 0 ? " first" : "") + '"><div class="rh"><span>' + HT(k === 0) + (k + 1) + ". " + r.name + (k === 0 && !tie ? ' <span class="badge">Termurah</span>' : "") + "</span><b>" + rp(r.u) + " / " + c.perL + '</b></div><div class="bar"><i style="width:' + Math.max(4, r.u / last.u * 100) + '%"></i></div><div class="meta">Bayar ' + rp(r.pay) + " untuk " + fmt(r.q) + " " + c.base + (more ? " · " + more : "") + "</div></div>"
    });
    var key = rows.length + ":" + w.i; done = true; res.className = key !== lastKey ? "anim" : ""; lastKey = key; res.innerHTML = h + "</div>"
}
document.getElementById("cats").addEventListener("click", function (e) { var k = e.target.getAttribute("data-c"); if (!k || k === cat) return; cat = k; items.forEach(function (it) { it.unit = CATS[cat].def }); drawCats(); drawItems(); stale() });
document.getElementById("items").addEventListener("input", function (e) {
    var t = e.target, i = t.getAttribute("data-i"); if (i === null) return; var k = t.getAttribute("data-k");
    items[i][k] = k === "price" ? t.value.replace(/\D/g, "") : t.value;
    if (k === "promo") { drawItems() } stale()
});
document.getElementById("items").addEventListener("click", function (e) { var r = e.target.getAttribute("data-r"); if (r === null) return; if (items.length <= 2) return; items.splice(+r, 1); drawItems(); stale() });
document.getElementById("add").addEventListener("click", function () { if (items.length >= 8) return; items.push(blank(items.length)); drawItems(); stale() });
document.getElementById("clr").addEventListener("click", function () { items = [blank(0), blank(1)]; drawItems(); showEmpty() });
function go(d) { var ks = Object.keys(CATS); cat = ks[(ks.indexOf(cat) + d + ks.length) % ks.length]; items.forEach(function (it) { it.unit = CATS[cat].def }); drawCats(); drawItems(); stale() }
document.getElementById("chk").addEventListener("click", function () { check(); document.getElementById("res").scrollIntoView({ block: "nearest", behavior: "smooth" }) });
document.getElementById("items").addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); check() } });
document.getElementById("pv").addEventListener("click", function () { go(-1) });
document.getElementById("nx").addEventListener("click", function () { go(1) });
document.getElementById("pl").addEventListener("click", function () { demo(); drawCats(); drawItems(); stale() });
function dd(i, k, opts, val, lab) {
    var cur = opts.filter(function (o) { return o[0] === val })[0] || opts[0];
    var li = opts.map(function (o) { return '<li role="option" tabindex="-1" data-v="' + o[0] + '" aria-selected="' + (o[0] === cur[0]) + '">' + o[1] + "</li>" }).join("");
    return '<div class="dd" data-i="' + i + '" data-k="' + k + '"><button type="button" class="dd-b" aria-haspopup="listbox" aria-expanded="false" aria-label="' + lab + '"><span>' + cur[1] + '</span><i class="dd-c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></i></button><ul class="dd-l" role="listbox" hidden>' + li + "</ul></div>"
}
function ddClose() { document.querySelectorAll(".dd.open").forEach(function (d) { d.classList.remove("open"); d.querySelector(".dd-b").setAttribute("aria-expanded", "false"); d.querySelector(".dd-l").hidden = true; var c = d.closest(".it"); if (c) c.classList.remove("dd-open") }) }
function ddOpen(d) { ddClose(); d.classList.add("open"); d.querySelector(".dd-b").setAttribute("aria-expanded", "true"); d.querySelector(".dd-l").hidden = false; d.closest(".it").classList.add("dd-open"); var s = d.querySelector('[aria-selected="true"]'); if (s) s.focus() }
function ddPick(d, li) {
    var i = d.getAttribute("data-i"), k = d.getAttribute("data-k"); items[i][k] = li.getAttribute("data-v");
    if (k === "promo") { drawItems() } else { d.querySelector(".dd-b span").textContent = li.textContent; d.querySelectorAll("li").forEach(function (x) { x.setAttribute("aria-selected", x === li) }); ddClose(); d.querySelector(".dd-b").focus() } stale()
}
document.getElementById("items").addEventListener("click", function (e) {
    var li = e.target.closest("li[data-v]"); if (li) { ddPick(li.closest(".dd"), li); return }
    var b = e.target.closest(".dd-b"); if (b) { var d = b.parentNode; if (d.classList.contains("open")) ddClose(); else ddOpen(d) }
});
document.addEventListener("click", function (e) { if (!e.target.closest(".dd")) ddClose() });
document.getElementById("items").addEventListener("keydown", function (e) {
    var d = e.target.closest(".dd"); if (!d) return;
    if (e.target.classList.contains("dd-b")) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); ddOpen(d) } return }
    var lis = [].slice.call(d.querySelectorAll("li")), ix = lis.indexOf(e.target);
    if (e.key === "ArrowDown") { e.preventDefault(); lis[Math.min(ix + 1, lis.length - 1)].focus() }
    else if (e.key === "ArrowUp") { e.preventDefault(); lis[Math.max(ix - 1, 0)].focus() }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ddPick(d, e.target) }
    else if (e.key === "Escape" || e.key === "Tab") { var b = d.querySelector(".dd-b"); ddClose(); if (e.key === "Escape") { e.preventDefault(); b.focus() } }
});
items = [blank(0), blank(1)]; drawCats(); drawItems(); showEmpty();
setTimeout(function () { document.body.classList.remove("intro") }, 1600);
document.addEventListener("click", function (e) { if (matchMedia("(prefers-reduced-motion:reduce)").matches) return; var b = document.createElement("i"); b.className = "burst"; b.style.left = e.clientX + "px"; b.style.top = e.clientY + "px"; document.body.appendChild(b); setTimeout(function () { b.remove() }, 700) });
