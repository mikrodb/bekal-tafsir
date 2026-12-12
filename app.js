"use strict";

const KUNCI = "bekal-tafsir";
const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const idBaru = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- Tanggal (selalu waktu setempat, bukan UTC) ----------
const kunciTgl = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const mundur = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
const hariIni = () => kunciTgl(new Date());
const tglPanjang = d => d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// ---------- Penyimpanan ----------
const kosong = () => ({ versi: 1, kitab: {}, cek: {}, target: structuredClone(TARGET_AWAL), log: {}, catatan: [], cadangan: null });
const objek = v => v && typeof v === "object" && !Array.isArray(v);

// Merapikan data dari penyimpanan atau berkas cadangan. Mengembalikan null bila bukan data aplikasi ini.
function rapikan(d) {
  if (!objek(d) || d.versi !== 1 || !objek(d.kitab) || !objek(d.cek) || !objek(d.log)) return null;
  if (!Array.isArray(d.target) || !Array.isArray(d.catatan)) return null;
  if (![...d.target, ...d.catatan].every(x => objek(x) && typeof x.id === "string")) return null;
  if (!Object.values(d.log).every(Array.isArray)) return null;
  return { ...kosong(), ...d };
}

function muat() {
  let mentah = null;
  try {
    mentah = localStorage.getItem(KUNCI);
    if (!mentah) return kosong();
    const d = rapikan(JSON.parse(mentah));
    if (d) return d;
  } catch (e) { console.error(e); }
  // Data rusak: simpan salinannya supaya tidak tertimpa
  if (mentah) try { localStorage.setItem(KUNCI + "-rusak-" + Date.now(), mentah); } catch (e) { console.error(e); }
  return kosong();
}

let data = muat();

function simpan() {
  try { localStorage.setItem(KUNCI, JSON.stringify(data)); return true; }
  catch (e) { console.error(e); pesan("Gagal menyimpan. Unduh cadangan dari menu Lainnya."); return false; }
}

let jedaPesan;
function pesan(t) {
  const el = $("#pesan");
  el.textContent = t; el.classList.add("tampil");
  clearTimeout(jedaPesan); jedaPesan = setTimeout(() => el.classList.remove("tampil"), 3500);
}

// ---------- Potongan tampilan ----------
const STATUS = ["Belum", "Sedang dipelajari", "Selesai"];
const statusKitab = id => data.kitab[id] || 0;
const pilihStatus = k => `<select class="status" data-kitab="${k.id}" data-nilai="${statusKitab(k.id)}" aria-label="Status ${esc(k.judul)}">
  ${STATUS.map((s, i) => `<option value="${i}" ${i === statusKitab(k.id) ? "selected" : ""}>${s}</option>`).join("")}</select>`;
const barisCek = x => `<label class="cek"><input type="checkbox" data-cek="${x.id}" ${data.cek[x.id] ? "checked" : ""}><span>${esc(x.nama)}</span></label>`;
const persen = (a, b) => b ? Math.round(a / b * 100) : 0;
const batang = p => `<div class="batang" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="Progres"><i style="width:${p}%"></i></div>`;
const tautan = (url, teks) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(teks)}</a>`;

function progresTahap(t) {
  const kitab = KITAB.filter(k => k.tingkat === t.tingkat);
  return { selesai: kitab.filter(k => statusKitab(k.id) === 2).length + t.ilmu.filter(s => data.cek[s.id]).length, total: kitab.length + t.ilmu.length };
}

// ---------- Halaman: Harian ----------
let ubahTarget = false;

// Runtutan hari dengan minimal satu target selesai. Hari ini yang masih kosong belum memutusnya.
function runtutan() {
  const ada = n => (data.log[kunciTgl(mundur(n))] || []).length > 0;
  let i = ada(0) ? 0 : 1, n = 0;
  while (ada(i)) { n++; i++; }
  return n;
}

function harian() {
  const log = data.log[hariIni()] || [];
  const selesai = data.target.filter(t => log.includes(t.id)).length;
  const n = runtutan();
  const sedang = KITAB.filter(k => statusKitab(k.id) === 1);
  const minggu = [6, 5, 4, 3, 2, 1, 0].map(i => {
    const d = mundur(i), jml = (data.log[kunciTgl(d)] || []).length;
    const p = Math.min(100, persen(jml, data.target.length));
    const nama = i ? d.toLocaleDateString("id-ID", { weekday: "short" }) : "<b>Ini</b>";
    return `<div title="${jml} target selesai"><div class="kolam"><i style="height:${p}%"></i></div>${nama}<br><span class="redup">${jml}</span></div>`;
  }).join("");
  return `
    <h1>Target hari ini</h1>
    <p class="redup">${tglPanjang(new Date())}</p>
    <div class="kartu">
      <div class="baris antara"><strong>${selesai} dari ${data.target.length} selesai</strong>
        <span class="redup kecil">${n ? `${n} hari berturut-turut` : "Mulai hari ini, bismillah"}</span></div>
      ${batang(persen(selesai, data.target.length))}
      <div class="daftar">${data.target.map(t => ubahTarget ? `
        <div class="baris" style="padding:10px 0" data-baris-target="${esc(t.id)}">
          <input class="tumbuh" data-target-nama value="${esc(t.nama)}" aria-label="Nama target" maxlength="80">
          <input style="width:130px" data-target-jumlah value="${esc(t.jumlah)}" aria-label="Jumlah" maxlength="40">
          <button class="hapus" data-aksi="hapus-target" data-id="${esc(t.id)}" aria-label="Hapus target ${esc(t.nama)}">Hapus</button>
        </div>` : `
        <label class="cek"><input type="checkbox" data-harian="${esc(t.id)}" ${log.includes(t.id) ? "checked" : ""}>
          <span class="tumbuh">${esc(t.nama)}</span><span class="redup kecil">${esc(t.jumlah)}</span></label>`).join("")
        || `<p class="redup">Belum ada target. Tekan “Atur target” untuk menambah.</p>`}</div>
      <div class="baris" style="margin-top:12px">${ubahTarget
        ? `<button data-aksi="simpan-target">Simpan target</button><button class="sepi" data-aksi="tambah-target">Tambah</button>`
        : `<button class="sepi" data-aksi="atur-target">Atur target</button>`}</div>
    </div>
    <h2>Tujuh hari terakhir</h2>
    <div class="kartu minggu">${minggu}</div>
    <h2>Kitab yang sedang dipelajari</h2>
    <div class="kartu daftar">${sedang.map(k => `<div class="baris antara" style="padding:8px 0"><span class="tumbuh">${esc(k.judul)}</span>${pilihStatus(k)}</div>`).join("")
      || `<p class="redup" style="margin:0">Belum ada. Tandai kitabmu di <a href="#peta">Peta</a> atau <a href="#kitab">Kitab</a>.</p>`}</div>`;
}

// Dipanggil sebelum menambah, menghapus, atau menyimpan target supaya ketikan tidak hilang
function bacaTarget() {
  document.querySelectorAll("[data-baris-target]").forEach(b => {
    const t = data.target.find(x => x.id === b.dataset.barisTarget);
    if (t) { t.nama = $("[data-target-nama]", b).value.trim(); t.jumlah = $("[data-target-jumlah]", b).value.trim(); }
  });
}

// ---------- Halaman: Peta ----------
function peta() {
  return `<h1>Peta belajar</h1>
    <p class="redup">Urutan ini panduan umum. Ikuti urutan guru jika berbeda.</p>
    ${TAHAP.map(t => {
      const p = progresTahap(t);
      return `<h2>${esc(t.nama)}</h2>
      <div class="kartu">
        <p>${esc(t.tujuan)}</p>
        <div class="kecil redup">${p.selesai} dari ${p.total} selesai</div>${batang(persen(p.selesai, p.total))}
        <h3 style="margin-top:16px">Kemampuan</h3>
        <div class="daftar">${t.ilmu.map(barisCek).join("")}</div>
        <h3 style="margin-top:16px">Kitab</h3>
        ${Object.entries(BIDANG).map(([b, nama]) => {
          const ks = KITAB.filter(k => k.tingkat === t.tingkat && k.bidang === b);
          return ks.length ? `<details data-lipat="${t.tingkat}-${b}" ${lipat.has(`${t.tingkat}-${b}`) ? "open" : ""}><summary>${esc(nama)} <span class="redup kecil">${ks.filter(k => statusKitab(k.id) === 2).length}/${ks.length}</span></summary>
            ${ks.map(k => `<div class="baris antara" style="padding:6px 0"><span class="tumbuh">${esc(k.judul)}</span>${pilihStatus(k)}</div>`).join("")}</details>` : "";
        }).join("")}
      </div>`;
    }).join("")}`;
}
const lipat = new Set();

// ---------- Halaman: Kitab ----------
const saring = { q: "", bidang: "", tingkat: "" };
const polos = s => String(s ?? "").toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/['’‘`-]/g, "");

function kitab() {
  return `<h1>Katalog kitab</h1>
    <p class="redup">${KITAB.length} kitab pilihan sebagai titik awal.</p>
    <div class="kolom">
      <label>Cari<input id="cari-kitab" type="search" placeholder="Judul, penulis, atau metode" value="${esc(saring.q)}"></label>
      <label>Bidang<select data-saring="bidang"><option value="">Semua bidang</option>${Object.entries(BIDANG).map(([k, v]) => `<option value="${k}" ${saring.bidang === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>
      <label>Tingkat<select data-saring="tingkat"><option value="">Semua tingkat</option>${Object.entries(TINGKAT).map(([k, v]) => `<option value="${k}" ${saring.tingkat === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    </div>
    <div id="hasil-kitab">${hasilKitab()}</div>`;
}

function hasilKitab() {
  const q = polos(saring.q.trim());
  const hasil = KITAB.filter(k => (!saring.bidang || k.bidang === saring.bidang) && (!saring.tingkat || k.tingkat === +saring.tingkat)
    && (!q || polos([k.judul, k.arab, k.penulis, k.mazhab, k.metode, k.ket].join(" ")).includes(q)));
  return `<p class="kecil redup">${hasil.length} kitab</p>` + (hasil.map(k => `
    <article class="kartu">
      <div class="baris antara"><h3 class="tumbuh">${esc(k.judul)}</h3>${pilihStatus(k)}</div>
      ${k.arab ? `<div class="arab" lang="ar" dir="rtl">${esc(k.arab)}</div>` : ""}
      <div>${esc(k.penulis)}</div>
      <p class="kecil redup">${[BIDANG[k.bidang], TINGKAT[k.tingkat], k.metode, k.mazhab && "Mazhab: " + k.mazhab].filter(Boolean).map(esc).join(" · ")}</p>
      <p>${esc(k.ket)}</p>
      <div class="baris kecil">${k.link ? tautan(k.link, "Baca di Sunnah.com") : ""}
        ${k.arab ? tautan("https://archive.org/search?query=" + encodeURIComponent(k.arab), "Cari di Archive.org") : ""}
        <a href="#catatan-baru/${k.id}">Buat catatan</a></div>
    </article>`).join("") || `<div class="kartu">Tidak ada yang cocok. Coba kata lain atau kosongkan saringan.</div>`);
}

// ---------- Halaman: Catatan ----------
let cariCatatan = "";
const rujukan = c => c.jenis === "ayat" ? `QS ${SURAH[c.surah - 1]?.nama ?? "?"} [${c.surah}]: ${c.ayat}${c.ayatAkhir ? "–" + c.ayatAkhir : ""}` : `Hadits: ${c.hadits}`;
const PERIKSA = ["Belum dicocokkan", "Sudah dicocokkan dengan kitab cetak", "Sudah diperiksa guru"];

function catatan() {
  return `<div class="baris antara"><h1>Catatan</h1><a class="tombol" style="text-decoration:none" href="#catatan-baru">Catatan baru</a></div>
    <p class="redup">Setiap catatan membawa kitab, jilid, dan halamannya.</p>
    <label>Cari<input id="cari-catatan" type="search" placeholder="Surah, kitab, tema, atau isi" value="${esc(cariCatatan)}"></label>
    <div id="hasil-catatan" style="margin-top:14px">${hasilCatatan()}</div>`;
}

function hasilCatatan() {
  const q = polos(cariCatatan.trim());
  const hasil = data.catatan.filter(c => !q || polos([rujukan(c), c.teks, c.isi, c.kitab, c.tema, c.derajat].join(" ")).includes(q))
    .sort((a, b) => String(b.diubah).localeCompare(String(a.diubah)));
  if (!data.catatan.length) return `<div class="kartu">Belum ada catatan. Mulai dari satu ayat yang sedang kamu hafal, lalu tulis penjelasannya dari satu kitab.</div>`;
  return hasil.map(c => `
    <article class="kartu">
      <div class="baris antara"><h3 class="tumbuh">${esc(rujukan(c))}</h3><span class="tanda ${c.periksa ? "" : "belum"}">${PERIKSA[c.periksa] ?? PERIKSA[0]}</span></div>
      ${c.teks ? `<div class="arab" lang="ar" dir="rtl">${esc(c.teks)}</div>` : ""}
      <p class="isi-catatan" style="margin-top:8px">${esc(c.isi)}</p>
      <p class="kecil redup">${esc(c.kitab)}, ${c.jilid ? `jilid ${esc(c.jilid)}, ` : ""}hlm. ${esc(c.halaman)}${c.cetakan ? ` (${esc(c.cetakan)})` : ""}
        ${c.derajat ? `<br>Derajat: ${esc(c.derajat)}${c.penilai ? `, menurut ${esc(c.penilai)}` : ""}` : ""}${c.tema ? `<br>Tema: ${esc(c.tema)}` : ""}</p>
      <div class="baris">
        <a href="#catatan-ubah/${esc(c.id)}">Ubah</a>
        ${c.jenis === "ayat" ? tautan(`https://tafsir.app/${+c.surah}/${+c.ayat}`, "Bandingkan tafsir") : ""}
        <button class="hapus" style="margin-left:auto" data-aksi="hapus-catatan" data-id="${esc(c.id)}">Hapus</button>
      </div>
    </article>`).join("") || `<div class="kartu">Tidak ada catatan yang cocok.</div>`;
}

function formCatatan(c, judul) {
  const isian = (nama, label, atr = "") => `<label>${label}<input name="${nama}" value="${esc(c[nama])}" ${atr}></label>`;
  return `<h1>${judul}</h1>
  <form id="form-catatan" class="kartu" data-id="${esc(c.id || "")}" style="margin-top:16px">
    <div class="kolom"><label>Jenis<select name="jenis"><option value="ayat">Ayat Al-Qur'an</option><option value="hadits" ${c.jenis === "hadits" ? "selected" : ""}>Hadits</option></select></label></div>
    <fieldset data-untuk="ayat"><div class="kolom">
      <label>Surah<select name="surah">${SURAH.map((s, i) => `<option value="${i + 1}" ${+c.surah === i + 1 ? "selected" : ""}>${i + 1}. ${esc(s.nama)}</option>`).join("")}</select></label>
      ${isian("ayat", 'Ayat <span class="redup" id="batas-ayat"></span>', 'type="number" min="1" required')}
      ${isian("ayatAkhir", "Sampai ayat (opsional)", 'type="number" min="1"')}
    </div></fieldset>
    <fieldset data-untuk="hadits"><div class="kolom">
      ${isian("hadits", "Riwayat dan nomor", 'required maxlength="200" placeholder="HR Al-Bukhari no. 1"')}
      ${isian("derajat", "Derajat", 'maxlength="100" list="derajat" placeholder="Shahih"')}
      ${isian("penilai", "Dinilai oleh", 'maxlength="100"')}
    </div><datalist id="derajat"><option>Shahih</option><option>Hasan</option><option>Dha'if</option><option>Maudhu'</option><option>Belum diketahui</option></datalist></fieldset>
    <p><label>Teks Arab (opsional)<textarea name="teks" class="arab" lang="ar" dir="rtl">${esc(c.teks)}</textarea></label></p>
    <p><label>Catatan<textarea name="isi" required style="min-height:180px">${esc(c.isi)}</textarea></label></p>
    <h2 style="margin-top:20px">Sumber</h2>
    <div class="kolom">
      ${isian("kitab", "Kitab", 'required list="daftar-kitab" maxlength="200"')}
      ${isian("jilid", "Jilid (kosongkan jika satu jilid)", 'maxlength="20"')}
      ${isian("halaman", "Halaman", 'required maxlength="40"')}
      ${isian("cetakan", "Penerbit dan pentahqiq", 'maxlength="200"')}
    </div>
    <datalist id="daftar-kitab">${KITAB.map(k => `<option value="${esc(k.judul)}">`).join("")}</datalist>
    <div class="kolom">
      <label>Pemeriksaan<select name="periksa">${PERIKSA.map((p, i) => `<option value="${i}" ${+c.periksa === i ? "selected" : ""}>${p}</option>`).join("")}</select></label>
      ${isian("tema", "Tema (opsional)", 'maxlength="100" placeholder="Sabar, akhlak"')}
    </div>
    <div class="baris"><button type="submit">Simpan catatan</button><button type="button" class="sepi" data-aksi="batal-catatan">Batal</button></div>
  </form>`;
}

// Menampilkan isian sesuai jenis, dan membatasi nomor ayat sesuai surah
function sesuaikanForm() {
  const f = $("#form-catatan"); if (!f) return;
  f.querySelectorAll("[data-untuk]").forEach(x => { x.hidden = x.disabled = x.dataset.untuk !== f.elements.jenis.value; });
  const max = SURAH[f.elements.surah.value - 1].ayat;
  f.elements.ayat.max = f.elements.ayatAkhir.max = max;
  f.elements.ayatAkhir.min = f.elements.ayat.value || 1;
  $("#batas-ayat").textContent = `(1–${max})`;
}

// ---------- Halaman: Lainnya ----------
function lainnya() {
  const semua = AZHAR.flatMap(g => g.isi), siap = semua.filter(x => data.cek[x.id]).length;
  return `<h1>Persiapan Al-Azhar</h1>
    <p class="redup">Syarat bisa berubah tiap tahun. Pastikan ke Kemenag, KBRI Kairo, atau OIAA.</p>
    <div class="kartu"><strong>${siap} dari ${semua.length} siap</strong>${batang(persen(siap, semua.length))}
      ${AZHAR.map(g => `<h3 style="margin-top:16px">${esc(g.grup)}</h3><div class="daftar">${g.isi.map(barisCek).join("")}</div>`).join("")}</div>
    <h2>Sumber kitab online</h2>
    <div class="kartu daftar">${SUMBER.map(s => `<div style="padding:10px 0">${tautan(s.url, s.nama)}<div class="kecil redup">${esc(s.guna)}</div></div>`).join("")}</div>
    <h2>Cadangan data</h2>
    <div class="kartu">
      <p>Data hanya tersimpan di browser ini. Unduh cadangan secara rutin, dan pakai berkasnya untuk pindah ke perangkat lain.</p>
      <p class="kecil redup">${data.cadangan ? "Terakhir diunduh: " + tglPanjang(new Date(data.cadangan)) : "Belum pernah mengunduh cadangan."}</p>
      <div class="baris"><button data-aksi="unduh">Unduh cadangan</button><button class="sepi" data-aksi="pulihkan">Pulihkan dari berkas</button></div>
      <input type="file" id="berkas" accept=".json,application/json" hidden>
    </div>`;
}

function unduh() {
  data.cadangan = new Date().toISOString(); simpan();
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url; a.download = `bekal-tafsir-${hariIni()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function pulihkan(berkas) {
  let baru = null;
  try { baru = rapikan(JSON.parse(await berkas.text())); } catch (e) { console.error(e); }
  if (!baru) return pesan("Berkas ini bukan cadangan Bekal Tafsir.");
  if (!confirm(`Ganti semua data di perangkat ini dengan isi cadangan (${baru.catatan.length} catatan)? Data sekarang (${data.catatan.length} catatan) akan hilang.`)) return;
  data = baru;
  if (simpan()) pesan("Data sudah dipulihkan.");
  gambar();
}

// ---------- Navigasi ----------
const HALAMAN = { harian, peta, kitab, catatan, lainnya };

function gambar() {
  const [h, id] = location.hash.slice(1).split("/");
  let html;
  if (h === "catatan-baru") html = formCatatan({ jenis: KITAB.find(k => k.id === id)?.bidang === "hadits" ? "hadits" : "ayat", surah: 1, periksa: 0, kitab: KITAB.find(k => k.id === id)?.judul }, "Catatan baru");
  else if (h === "catatan-ubah") {
    const c = data.catatan.find(x => x.id === id);
    html = c ? formCatatan(c, "Ubah catatan") : catatan();
  } else html = (Object.hasOwn(HALAMAN, h) ? HALAMAN[h] : harian)();
  $("#isi").innerHTML = html;
  const aktif = h.startsWith("catatan") ? "catatan" : Object.hasOwn(HALAMAN, h) ? h : "harian";
  document.querySelectorAll("#nav a").forEach(a => a.hash === "#" + aktif ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  sesuaikanForm();
}

addEventListener("hashchange", () => {
  if (ubahTarget) { bacaTarget(); rapikanTarget(); }
  gambar(); scrollTo(0, 0); $("#isi").focus({ preventScroll: true });
});

function rapikanTarget() {
  data.target = data.target.filter(t => t.nama);
  ubahTarget = false; return simpan();
}

// ---------- Aksi ----------
document.addEventListener("click", e => {
  const el = e.target.closest("[data-aksi]"); if (!el) return;
  const id = el.dataset.id;
  switch (el.dataset.aksi) {
    case "atur-target": ubahTarget = true; gambar(); break;
    case "tambah-target":
      bacaTarget(); data.target.push({ id: idBaru(), nama: "", jumlah: "" }); gambar();
      [...document.querySelectorAll("[data-target-nama]")].pop().focus(); break;
    case "hapus-target": bacaTarget(); data.target = data.target.filter(t => t.id !== id); gambar(); break;
    case "simpan-target": bacaTarget(); if (rapikanTarget()) pesan("Target disimpan."); gambar(); break;
    case "hapus-catatan": {
      const c = data.catatan.find(x => x.id === id);
      if (c && confirm(`Hapus catatan ${rujukan(c)}? Ini tidak bisa dibatalkan.`)) {
        data.catatan = data.catatan.filter(x => x.id !== id);
        if (simpan()) pesan("Catatan dihapus.");
        gambar();
      } break;
    }
    case "batal-catatan": location.hash = "catatan"; break;
    case "unduh": unduh(); gambar(); pesan("Cadangan diunduh."); break;
    case "pulihkan": $("#berkas").click(); break;
  }
});

document.addEventListener("change", e => {
  const el = e.target, d = el.dataset;
  if (d.kitab) {
    data.kitab[d.kitab] = +el.value; simpan(); gambar();
    $(`[data-kitab="${d.kitab}"]`)?.focus({ preventScroll: true });
  } else if (d.cek) {
    if (el.checked) data.cek[d.cek] = true; else delete data.cek[d.cek];
    simpan(); gambar(); $(`[data-cek="${d.cek}"]`)?.focus({ preventScroll: true });
  } else if (d.harian) {
    const k = hariIni(), log = new Set(data.log[k] || []);
    el.checked ? log.add(d.harian) : log.delete(d.harian);
    if (log.size) data.log[k] = [...log]; else delete data.log[k];
    simpan(); gambar(); $(`[data-harian="${d.harian}"]`)?.focus({ preventScroll: true });
  } else if (d.saring) {
    saring[d.saring] = el.value; $("#hasil-kitab").innerHTML = hasilKitab();
  } else if (el.id === "berkas" && el.files[0]) {
    pulihkan(el.files[0]); el.value = "";
  } else if (el.form?.id === "form-catatan") sesuaikanForm();
});

document.addEventListener("input", e => {
  if (e.target.id === "cari-kitab") { saring.q = e.target.value; $("#hasil-kitab").innerHTML = hasilKitab(); }
  if (e.target.id === "cari-catatan") { cariCatatan = e.target.value; $("#hasil-catatan").innerHTML = hasilCatatan(); }
});

document.addEventListener("toggle", e => {
  const k = e.target.dataset?.lipat; if (k) e.target.open ? lipat.add(k) : lipat.delete(k);
}, true);

document.addEventListener("submit", e => {
  if (e.target.id !== "form-catatan") return;
  e.preventDefault();
  const f = e.target, c = Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, v.trim()]));
  const kurang = ["isi", "kitab", "halaman", c.jenis === "hadits" ? "hadits" : "ayat"].find(k => !c[k]);
  if (kurang) { f.elements[kurang].focus(); return pesan("Lengkapi dulu isian yang wajib."); }
  c.periksa = +c.periksa;
  const lama = data.catatan.find(x => x.id === f.dataset.id);
  c.id = lama?.id || idBaru(); c.diubah = new Date().toISOString();
  const sebelum = data.catatan;
  data.catatan = lama ? sebelum.map(x => x.id === c.id ? c : x) : [...sebelum, c];
  if (!simpan()) { data.catatan = sebelum; return; } // formulir tetap terbuka agar isian tidak hilang
  location.hash = "catatan"; pesan("Catatan disimpan.");
});

// Dua tab terbuka: ikuti perubahan dari tab lain, kecuali saat sedang mengisi formulir
addEventListener("storage", e => {
  if (e.key !== KUNCI || !e.newValue) return;
  const baru = rapikan(JSON.parse(e.newValue));
  if (baru) { data = baru; if (!$("#form-catatan") && !ubahTarget) gambar(); }
});

// Berganti hari saat aplikasi dibiarkan terbuka
let tglTampil = hariIni();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && tglTampil !== hariIni()) { tglTampil = hariIni(); if (!$("#form-catatan") && !ubahTarget) gambar(); }
});

gambar();

// Mode offline dan pemasangan di HP. Hanya aktif lewat alamat web, bukan saat index.html dibuka langsung.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(e => console.error(e));
  navigator.storage?.persist?.().catch(e => console.error(e)); // minta browser tidak menghapus data otomatis
}
