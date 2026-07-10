import { SystemConfig } from "./config.js";

// Helper delay untuk animasi sekuensial
const delay = (ms) => new Promise((res) => setTimeout(ms, res));

// ==========================================
// 1. ARRAY ANIMATOR ENGINE (FIXED LABELS UI)
// ==========================================
export const ArrayAnimator = {
  items: new Array(8).fill(null),
  matrix: Array(3)
    .fill(null)
    .map(() => Array(4).fill(null)),
  dynArray: [null, null],
  dynSize: 0,
  variant: "Array 1 Dimensi",

  init(containerEl, variantName) {
    this.variant = variantName || "Array 1 Dimensi";

    let controls = "";
    if (this.variant === "Array 1 Dimensi") {
      controls = `
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Nomor Indeks:</label>
                    <input type="number" id="arr-idx" placeholder="0 - 7" min="0" max="7" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:110px; font-weight:600; background:#fff;">
                </div>
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Isi Nilai/Data:</label>
                    <input type="text" id="arr-val" placeholder="Ex: 99" maxlength="4" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:110px; font-weight:600; background:#fff;">
                </div>
                <button class="btn" id="btn-arr-set" style="background:var(--primary-indigo); color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">Set Data</button>
                <div style="width:2px; height:35px; background:var(--border-color); align-self:flex-end; margin:0 4px;"></div>
                <button class="btn" id="btn-arr-random" style="background:var(--secondary-mint); color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">⚡ Isi Acak Penuh</button>
                <button class="btn" id="btn-arr-clear" style="background:#E11D48; color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">🗑️ Kosongkan</button>
            `;
    } else if (this.variant === "Array Multidimensi") {
      controls = `
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Pilih Baris:</label>
                    <input type="number" id="arr-row" placeholder="0 - 2" min="0" max="2" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:100px; font-weight:600; background:#fff;">
                </div>
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Pilih Kolom:</label>
                    <input type="number" id="arr-col" placeholder="0 - 3" min="0" max="3" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:100px; font-weight:600; background:#fff;">
                </div>
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Isi Data:</label>
                    <input type="text" id="arr-val" placeholder="Ex: A1" maxlength="4" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:90px; font-weight:600; background:#fff;">
                </div>
                <button class="btn" id="btn-arr-set" style="background:var(--primary-indigo); color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">Set Cell</button>
                <div style="width:2px; height:35px; background:var(--border-color); align-self:flex-end; margin:0 4px;"></div>
                <button class="btn" id="btn-arr-random" style="background:var(--secondary-mint); color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">⚡ Acak Matriks</button>
                <button class="btn" id="btn-arr-clear" style="background:#E11D48; color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">🗑️ Reset</button>
            `;
    } else {
      controls = `
                <div style="display:flex; flex-direction:column; gap:4px;">
                    <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Masukkan Nilai:</label>
                    <input type="text" id="arr-val" placeholder="Ex: 55" maxlength="4" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:120px; font-weight:600; background:#fff;">
                </div>
                <button class="btn" id="btn-arr-push" style="background:var(--primary-indigo); color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">➕ Push Data</button>
                <button class="btn" id="btn-arr-pop" style="background:#E11D48; color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">➖ Pop Data</button>
                <div style="width:2px; height:35px; background:var(--border-color); align-self:flex-end; margin:0 4px;"></div>
                <button class="btn" id="btn-arr-random" style="background:var(--secondary-mint); color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">⚡ Push Acak (x3)</button>
                <button class="btn" id="btn-arr-clear" style="background:#64748b; color:#fff; padding:10px 16px; border-radius:8px; font-weight:700; border:none; cursor:pointer; height:40px; align-self:flex-end;">🗑️ Reset Total</button>
                
                <div id="dyn-log" style="margin-left:auto; font-family:monospace; font-size:12px; color:var(--accent-amber); font-weight:700; padding:10px 14px; border:2px solid var(--border-color); border-radius:8px; background:#fff; height:40px; display:flex; align-items:center; box-sizing:border-box; align-self:flex-end;">Kapasitas: ${this.dynArray.length} | Terisi: ${this.dynSize}</div>
            `;
    }

    containerEl.innerHTML = `
            <div class="animator-container">
                <div class="controls-bar" style="background: var(--bg-main); padding: 16px 20px; border-radius: 12px; border: 1px solid var(--border-color); display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; margin-bottom: 20px;">
                    ${controls}
                </div>
                <div class="stage-viewport" id="arr-stage" style="min-height: 280px; background: #fff; border: 2px dashed var(--border-color); border-radius: 12px; padding: 40px; display: flex; justify-content: center; align-items: center; overflow-x: auto; flex-direction:column; gap:20px;"></div>
            </div>`;

    this.bindEvents();
    this.render();
  },

  bindEvents() {
    const randNum = () => Math.floor(Math.random() * 90) + 10;

    if (this.variant === "Array 1 Dimensi") {
      document.getElementById("btn-arr-set").onclick = () => {
        const idx = parseInt(document.getElementById("arr-idx").value);
        const val = document.getElementById("arr-val").value;
        if (isNaN(idx) || idx < 0 || idx >= this.items.length)
          return alert("Indeks diluar batas kapasitas memori!");
        this.items[idx] = val || randNum();
        this.render();
      };
      document.getElementById("btn-arr-random").onclick = () => {
        for (let i = 0; i < this.items.length; i++) this.items[i] = randNum();
        this.render();
      };
      document.getElementById("btn-arr-clear").onclick = () => {
        this.items.fill(null);
        this.render();
      };
    } else if (this.variant === "Array Multidimensi") {
      document.getElementById("btn-arr-set").onclick = () => {
        const r = parseInt(document.getElementById("arr-row").value);
        const c = parseInt(document.getElementById("arr-col").value);
        const val = document.getElementById("arr-val").value;
        if (
          isNaN(r) ||
          isNaN(c) ||
          r < 0 ||
          r >= this.matrix.length ||
          c < 0 ||
          c >= this.matrix[0].length
        )
          return alert("Koordinat Matrix diluar batas!");
        this.matrix[r][c] = val || randNum();
        this.render();
      };
      document.getElementById("btn-arr-random").onclick = () => {
        for (let r = 0; r < this.matrix.length; r++) {
          for (let c = 0; c < this.matrix[0].length; c++)
            this.matrix[r][c] = randNum();
        }
        this.render();
      };
      document.getElementById("btn-arr-clear").onclick = () => {
        for (let r = 0; r < this.matrix.length; r++) {
          for (let c = 0; c < this.matrix[0].length; c++)
            this.matrix[r][c] = null;
        }
        this.render();
      };
    } else {
      const pushData = async (val) => {
        const log = document.getElementById("dyn-log");
        if (this.dynSize >= this.dynArray.length) {
          log.innerHTML = `<span style="color:#E11D48;">Penuh! Alokasi Baru 2x Lipat...</span>`;
          await this.delay(600);
          const newCap = this.dynArray.length * 2;
          const newArr = new Array(newCap).fill(null);
          for (let i = 0; i < this.dynArray.length; i++)
            newArr[i] = this.dynArray[i];
          this.dynArray = newArr;
          this.render();
          await this.delay(600);
        }
        this.dynArray[this.dynSize] = val;
        this.dynSize++;
        log.innerHTML = `Kapasitas: ${this.dynArray.length} | Terisi: ${this.dynSize}`;
        this.render();
      };

      document.getElementById("btn-arr-push").onclick = () => {
        let val = document.getElementById("arr-val").value;
        pushData(val || randNum());
      };
      document.getElementById("btn-arr-pop").onclick = () => {
        if (this.dynSize > 0) {
          this.dynSize--;
          this.dynArray[this.dynSize] = null;
          document.getElementById("dyn-log").innerHTML =
            `Kapasitas: ${this.dynArray.length} | Terisi: ${this.dynSize}`;
          this.render();
        }
      };
      document.getElementById("btn-arr-random").onclick = async () => {
        document.getElementById("btn-arr-random").disabled = true;
        for (let i = 0; i < 3; i++) await pushData(randNum());
        document.getElementById("btn-arr-random").disabled = false;
      };
      document.getElementById("btn-arr-clear").onclick = () => {
        this.dynArray = [null, null];
        this.dynSize = 0;
        document.getElementById("dyn-log").innerHTML =
          `Kapasitas: 2 | Terisi: 0`;
        this.render();
      };
    }
  },

  delay(ms) {
    return new Promise((res) => setTimeout(res, ms));
  },

  render() {
    const stage = document.getElementById("arr-stage");
    if (!stage) return;
    let html = "";
    if (this.variant === "Array Multidimensi") {
      html += `<div style="display:flex; flex-direction:column; gap:4px; padding:20px; background:var(--bg-main); border-radius:12px;">`;
      this.matrix.forEach((row, i) => {
        html += `<div style="display:flex; gap:4px;">`;
        row.forEach((cell, j) => {
          const isEmpty = cell === null || cell === "";
          html += `
                        <div style="width:60px; height:60px; border:2px solid ${isEmpty ? "var(--border-color)" : "var(--primary-indigo)"}; background:${isEmpty ? "#fff" : "var(--primary-light)"}; display:flex; align-items:center; justify-content:center; position:relative; border-radius:4px;">
                            <span style="position:absolute; top:2px; left:4px; font-size:9px; color:var(--text-muted); font-family:monospace;">[${i}][${j}]</span>
                            <span style="font-weight:800; color:var(--primary-indigo); font-size:16px;">${isEmpty ? "" : cell}</span>
                        </div>`;
        });
        html += `</div>`;
      });
      html += `</div>`;
    } else {
      const dataTarget =
        this.variant === "Dynamic Array" ? this.dynArray : this.items;
      html += `<div style="display:flex; gap:4px; padding:20px; background:var(--bg-main); border-radius:12px; flex-wrap:wrap; justify-content:center;">`;
      dataTarget.forEach((cell, i) => {
        const isEmpty = cell === null || cell === "";
        html += `
                    <div style="width:70px; height:70px; border:2px ${isEmpty ? "dashed" : "solid"} ${isEmpty ? "var(--border-color)" : "var(--primary-indigo)"}; background:${isEmpty ? "transparent" : "#fff"}; display:flex; flex-direction:column; align-items:center; justify-content:center; position:relative; border-radius:8px; box-shadow:${isEmpty ? "none" : "0 4px 6px rgba(0,0,0,0.05)"};">
                        <span style="position:absolute; bottom:-25px; font-size:12px; font-family:monospace; color:var(--text-muted); font-weight:700;">Idx ${i}</span>
                        <span style="font-weight:800; color:var(--primary-indigo); font-size:18px;">${isEmpty ? "" : cell}</span>
                    </div>`;
      });
      html += `</div>`;
    }
    stage.innerHTML = html;
  },
};

// ==========================================
// 2. HASH TABLE ANIMATOR ENGINE (DISTINCT ALGORITHMS)
// ==========================================
export const HashTableAnimator = {
  size: 7,
  table: new Array(7).fill(null),
  chainTable: Array(7)
    .fill(null)
    .map(() => []),
  variant: "Separate Chaining",

  init(containerEl, variantName) {
    this.variant = variantName || "Separate Chaining";
    this.table = new Array(7).fill(null);
    this.chainTable = Array(7)
      .fill(null)
      .map(() => []);

    containerEl.innerHTML = `
            <div class="animator-container">
                <div class="controls-bar" style="background: var(--bg-main); padding: 16px 20px; border-radius: 12px; border: 1px solid var(--border-color); display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px; margin-bottom: 20px;">
                    <div style="display:flex; flex-direction:column; gap:4px;">
                        <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Kunci (Key):</label>
                        <input type="text" id="hash-key" placeholder="Ex: Tamiang" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:130px; font-weight:600; background:#fff;">
                    </div>
                    <div style="display:flex; flex-direction:column; gap:4px;">
                        <label style="font-size:11px; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Nilai (Value):</label>
                        <input type="text" id="hash-val" placeholder="Ex: Data A" style="padding:10px; border-radius:8px; border:1px solid var(--border-color); width:130px; background:#fff;">
                    </div>
                    <button class="btn" id="btn-hash-insert" style="background:var(--primary-indigo); color:#fff; padding:10px 16px; border-radius:8px; font-weight:800; border:none; cursor:pointer; height:40px;">⚡ Hash & Insert</button>
                    <div style="width:2px; height:35px; background:var(--border-color); margin:0 4px;"></div>
                    <button class="btn" id="btn-hash-random" style="background:var(--secondary-mint); color:#fff; padding:10px 16px; border-radius:8px; font-weight:800; border:none; cursor:pointer; height:40px;">🎲 Insert Acak</button>
                    <button class="btn" id="btn-hash-clear" style="background:#E11D48; color:#fff; padding:10px 16px; border-radius:8px; font-weight:800; border:none; cursor:pointer; height:40px;">🗑️ Reset Tabel</button>
                    
                    <div id="hash-log" style="margin-left:auto; font-family:monospace; font-size:12px; background:#1e293b; padding:10px 15px; border-radius:8px; color:#cbd5e1; flex:1; text-align:left; min-height:40px; box-sizing:border-box; line-height:1.4;">Terminal Arsitektur ${this.variant} Siap.</div>
                </div>
                <div class="stage-viewport" id="hash-stage" style="min-height: 340px; background: #fff; border: 2px dashed var(--border-color); border-radius: 12px; padding: 30px; display: flex; flex-direction: column; align-items: center; gap: 10px;"></div>
            </div>`;

    this.bindEvents();
    this.render();
  },

  hashString(str) {
    let sum = 0;
    for (let i = 0; i < str.length; i++) sum += str.charCodeAt(i);
    return sum;
  },

  delay(ms) {
    return new Promise((res) => setTimeout(res, ms));
  },

  bindEvents() {
    const insertData = async (key, val) => {
      const log = document.getElementById("hash-log");
      const baseHash = this.hashString(key) % this.size;

      if (this.variant === "Separate Chaining") {
        log.innerHTML = `<b style="color:var(--secondary-mint);">[Chaining]</b> Hash("${key}") ➔ Indeks <b>[${baseHash}]</b>. Ditambahkan sebagai rantai baru.`;
        this.chainTable[baseHash].push({ k: key, v: val });
        this.render();
        return;
      }

      // Eksekusi Rumpun Probing (Open Addressing)
      let attempt = 0;
      let targetIdx = baseHash;
      const hash2_step = 5 - (this.hashString(key) % 5); // Langkah lompatan khusus Double Hashing

      while (this.table[targetIdx] !== null && attempt < this.size) {
        if (this.table[targetIdx].k === key) break; // Override data jika key kembar

        // Warnai merah pada slot yang bertabrakan untuk visualisasi
        log.innerHTML = `<b style="color:#ef4444;">[COLLISION]</b> Slot [${targetIdx}] Penuh! Mencari alamat alternatif...`;
        const el = document.getElementById(`hash-slot-${targetIdx}`);
        if (el) {
          el.style.background = "#fee2e2";
          el.style.borderColor = "#ef4444";
        }
        await this.delay(500);
        if (el) {
          el.style.background = "#fff";
          el.style.borderColor = "var(--border-color)";
        }

        attempt++;
        if (this.variant === "Linear Probing") {
          targetIdx = (baseHash + attempt) % this.size;
          log.innerHTML = `<i>Rumus Linear: (${baseHash} + ${attempt}) % 7 = Indeks ${targetIdx}</i>`;
        } else if (this.variant === "Quadratic Probing") {
          targetIdx = (baseHash + attempt * attempt) % this.size;
          log.innerHTML = `<i>Rumus Kuadrat: (${baseHash} + ${attempt}²) % 7 = Indeks ${targetIdx}</i>`;
        } else if (this.variant === "Double Hashing") {
          targetIdx = (baseHash + attempt * hash2_step) % this.size;
          log.innerHTML = `<i>Rumus Double Hash: (${baseHash} + ${attempt} * Hash2(${hash2_step})) % 7 = Indeks ${targetIdx}</i>`;
        }
        await this.delay(400);
      }

      if (
        attempt >= this.size ||
        (this.table[targetIdx] !== null && this.table[targetIdx].k !== key)
      ) {
        log.innerHTML = `<b style="color:#ef4444;">[CRITICAL]</b> Tabel Penuh! Gagal menempatkan "${key}".`;
        return alert("Hash Table penuh total!");
      }

      log.innerHTML = `<b style="color:var(--secondary-mint);">[SUKSES]</b> "${key}" masuk di slot <b>[${targetIdx}]</b> setelah <b>${attempt}</b> lompatan percobaan.`;
      this.table[targetIdx] = { k: key, v: val };
      this.render();

      const newEl = document.getElementById(`hash-slot-${targetIdx}`);
      if (newEl) {
        newEl.style.boxShadow = "0 0 12px var(--secondary-mint)";
        newEl.style.borderColor = "var(--secondary-mint)";
      }
    };

    document.getElementById("btn-hash-insert").onclick = () => {
      const key = document.getElementById("hash-key").value.trim();
      const val =
        document.getElementById("hash-val").value.trim() ||
        Math.floor(Math.random() * 99);
      if (!key)
        return alert("Kunci (Key) wajib diisi untuk komputasi matematika!");
      insertData(key, val);
      document.getElementById("hash-key").value = "";
      document.getElementById("hash-val").value = "";
    };

    document.getElementById("btn-hash-random").onclick = () => {
      const kotaAceh = [
        "Banda",
        "Meulaboh",
        "Takengon",
        "Sigli",
        "Subulussalam",
        "Lhoksukon",
        "Kutacane",
      ];
      const randomKey =
        kotaAceh[Math.floor(Math.random() * kotaAceh.length)] +
        "-" +
        Math.floor(Math.random() * 89 + 10);
      insertData(randomKey, Math.floor(Math.random() * 899 + 100));
    };

    document.getElementById("btn-hash-clear").onclick = () => {
      this.table.fill(null);
      this.chainTable = Array(7)
        .fill(null)
        .map(() => []);
      document.getElementById("hash-log").innerHTML =
        "Seluruh memori tabel dikosongkan.";
      this.render();
    };
  },

  render() {
    const stage = document.getElementById("hash-stage");
    if (!stage) return;
    let html = `<div style="width:100%; max-width:600px; display:flex; flex-direction:column; gap:6px;">`;

    for (let i = 0; i < this.size; i++) {
      html += `<div style="display:flex; align-items:center; gap:16px;">`;
      html += `<div style="width:35px; text-align:right; font-weight:800; color:var(--text-muted); font-family:monospace; font-size:13px;">[${i}]</div>`;

      if (this.variant === "Separate Chaining") {
        const chain = this.chainTable[i];
        html += `<div id="hash-slot-${i}" style="display:flex; flex:1; gap:8px; min-height:48px; background:var(--bg-main); padding:6px; border-radius:8px; border:1px solid var(--border-color); align-items:center; overflow-x:auto;">`;
        if (chain.length === 0)
          html += `<span style="color:var(--text-muted); font-size:11px; margin-left:8px;">Null (Kosong)</span>`;
        chain.forEach((item, j) => {
          html += `<div style="display:flex; align-items:center;">
                                <div style="background:#fff; border:2px solid var(--primary-indigo); border-radius:6px; padding:4px 10px; box-shadow:0 2px 4px rgba(0,0,0,0.05); min-width:90px; box-sizing:border-box;">
                                    <span style="color:var(--text-muted); font-size:10px; display:block; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">🔑 ${item.k}</span>
                                    <span style="font-weight:700; font-size:13px; color:var(--text-primary);">${item.v}</span>
                                </div>
                                ${j < chain.length - 1 ? `<span style="color:var(--primary-indigo); margin:0 6px; font-weight:900;">➔</span>` : ""}
                             </div>`;
        });
        html += `</div>`;
      } else {
        const item = this.table[i];
        html += `<div id="hash-slot-${i}" style="flex:1; height:48px; background:${item ? "#fff" : "var(--bg-main)"}; border:2px ${item ? "solid" : "dashed"} ${item ? "var(--primary-indigo)" : "var(--border-color)"}; border-radius:8px; display:flex; align-items:center; padding:0 14px; transition:all 0.3s;">`;
        if (item) {
          html += `<span style="color:var(--accent-amber); font-size:11px; font-weight:800; border-right:1px solid var(--border-color); padding-right:10px; margin-right:10px; width:80px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">🔑 ${item.k}</span><span style="font-weight:700; font-size:14px; color:var(--text-primary);">${item.v}</span>`;
        } else {
          html += `<span style="color:var(--text-muted); font-size:11px;">Empty Slot</span>`;
        }
        html += `</div>`;
      }
      html += `</div>`;
    }
    stage.innerHTML = html + `</div>`;
  },
};

// ==========================================
// 1. LINKED LIST ANIMATOR ENGINE (PREMIUM)
// ==========================================
export const LinkedListAnimator = {
  nodes: [],
  variant: "Singly Linked List",

  init(containerEl, variantName) {
    if (variantName) this.variant = variantName;

    containerEl.innerHTML = `
            <div class="animator-container">
                <div class="controls-bar" style="background: var(--bg-main); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                        <label style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Input Data Baru:</label>
                        <input type="text" id="node-input" placeholder="Cth: 99" maxlength="4" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 120px; font-weight: 600;">
                    </div>
                    <div style="display: flex; gap: 8px; align-items: flex-end; margin-top: 18px;">
                        <button class="btn" id="btn-ins-head" style="background: var(--secondary-mint); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Insert Head</button>
                        <button class="btn" id="btn-ins-tail" style="background: var(--primary-indigo); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Insert Tail</button>
                        <button class="btn" id="btn-del-head" style="background: var(--accent-amber); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Delete Head</button>
                        <button class="btn" id="btn-del-tail" style="background: #E11D48; color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Delete Tail</button>
                        <button class="btn btn-outline" id="btn-clear" style="background: #fff; border: 1px solid var(--border-color); padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset</button>
                    </div>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; margin: 12px 4px 4px;">
                    <span style="font-size: 13px; color: var(--text-secondary);">Mode Animasi Aktif: <b style="color: var(--primary-indigo);">${this.variant}</b></span>
                    <span style="font-size: 12px; color: var(--text-muted);" id="node-counter">Total Node: ${this.nodes.length}</span>
                </div>

                <div class="stage-viewport" id="stage-area" style="min-height: 240px; background: #fff; border: 2px dashed var(--border-color); border-radius: 12px; padding: 32px; display: flex; align-items: center; overflow-x: auto; gap: 0;">
                </div>
            </div>
        `;

    this.bindEvents();
    this.render();
  },

  bindEvents() {
    const input = document.getElementById("node-input");
    document.getElementById("btn-ins-head").onclick = () => {
      this.insertNode(
        input.value.trim() || Math.floor(Math.random() * 89) + 10,
        "head",
      );
      input.value = "";
      input.focus();
    };
    document.getElementById("btn-ins-tail").onclick = () => {
      this.insertNode(
        input.value.trim() || Math.floor(Math.random() * 89) + 10,
        "tail",
      );
      input.value = "";
      input.focus();
    };
    document.getElementById("btn-del-head").onclick = () => {
      if (this.nodes.length === 0) return alert("Linked list kosong!");
      this.nodes.shift();
      this.render();
    };
    document.getElementById("btn-del-tail").onclick = () => {
      if (this.nodes.length === 0) return alert("Linked list kosong!");
      this.nodes.pop();
      this.render();
    };
    document.getElementById("btn-clear").onclick = () => {
      this.nodes = [];
      this.render();
    };
  },

  insertNode(val, position) {
    if (this.nodes.length >= SystemConfig.animation.maxNodesLimit)
      return alert("Batas maksimal node tercapai!");
    const newNode = { id: Date.now(), value: val };
    position === "head"
      ? this.nodes.unshift(newNode)
      : this.nodes.push(newNode);
    this.render();
  },

  render() {
    const stage = document.getElementById("stage-area");
    const counter = document.getElementById("node-counter");
    if (!stage) return;
    if (counter) counter.innerText = `Total Node: ${this.nodes.length}`;

    if (this.nodes.length === 0) {
      stage.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; gap: 12px; padding: 20px 0; color: var(--text-muted);">
                    <span class="material-symbols-rounded" style="font-size: 48px; opacity: 0.5;">dataset</span>
                    <p style="font-size: 14px; font-weight: 500; margin: 0;">Linked List masih kosong.</p>
                </div>`;
      return;
    }

    let html = `<div style="font-size: 12px; font-weight: 700; color: var(--secondary-mint); padding: 8px 12px; border: 1px solid var(--secondary-mint); border-radius: 6px; background: var(--secondary-light); margin-right: 12px;">HEAD</div>`;

    this.nodes.forEach((node, index) => {
      const isLast = index === this.nodes.length - 1;
      let connectorHtml = "";

      if (this.variant.includes("Doubly")) {
        connectorHtml = isLast
          ? `<div style="font-weight: 800; color: var(--text-muted); padding: 0 12px;">⇄ NULL</div>`
          : `<div style="font-weight: 800; color: var(--primary-indigo); font-size: 20px; padding: 0 12px;">⇄</div>`;
      } else if (this.variant.includes("Circular")) {
        connectorHtml = isLast
          ? `<div style="font-weight: 700; color: var(--accent-amber); padding: 0 12px; font-size: 12px;">➔ ↺ (Ke Head)</div>`
          : `<div style="font-weight: 800; color: var(--primary-indigo); font-size: 20px; padding: 0 12px;">➔</div>`;
      } else {
        connectorHtml = isLast
          ? `<div style="font-weight: 800; color: var(--text-muted); padding: 0 12px;">➔ NULL</div>`
          : `<div style="font-weight: 800; color: var(--primary-indigo); font-size: 20px; padding: 0 12px;">➔</div>`;
      }

      html += `
                <div style="display: flex; align-items: center; animation: popIn 0.3s ease;">
                    <div style="border: 2px solid var(--primary-indigo); border-radius: 8px; background: #fff; box-shadow: 0 4px 6px rgba(0,0,0,0.05); display: flex; overflow: hidden;">
                        <div style="padding: 12px 18px; font-weight: 700; font-size: 16px; color: var(--text-primary); border-right: 1px solid var(--border-color);">${node.value}</div>
                        <div style="padding: 12px; background: var(--primary-light); color: var(--primary-indigo); font-weight: 700;">•</div>
                    </div>
                    ${connectorHtml}
                </div>`;
    });
    stage.innerHTML = html;
  },
};

// ==========================================
// 2. STACK ANIMATOR ENGINE (MULTI-VARIANTS PRO)
// ==========================================
export const StackAnimator = {
  items: [],
  redoItems: [], // Digunakan khusus untuk Undo-Redo Stack
  variant: "Array-Based Stack",
  limit: 8,

  init(containerEl, variantName) {
    if (variantName) this.variant = variantName;

    // Reset state saat berganti varian
    this.items = [];
    this.redoItems = [];
    this.limit = this.variant === "Dynamic Stack" ? 2 : 8;

    let controlsHtml = "";

    if (this.variant === "Undo-Redo Stack") {
      controlsHtml = `
            <div style="display: flex; flex-direction: column; gap: 4px;">
                <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">AKSI BARU:</label>
                <input type="text" id="stack-input" placeholder="Cth: Ketik A" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 140px; font-weight: 600;">
            </div>
            <div style="display: flex; gap: 8px; align-items: flex-end; margin-top: 18px;">
                <button class="btn" id="btn-action" style="background: var(--primary-indigo); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Lakukan Aksi</button>
                <button class="btn" id="btn-undo" style="background: var(--accent-amber); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">↩ Undo</button>
                <button class="btn" id="btn-redo" style="background: var(--secondary-mint); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">↪ Redo</button>
                <button class="btn" id="btn-clear-stack" style="background: #fff; border: 1px solid var(--border-color); padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset Semua</button>
            </div>
        `;
    } else if (this.variant === "Double-Ended Stack") {
      controlsHtml = `
            <div style="display: flex; flex-direction: column; gap: 4px;">
                <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">INPUT DATA:</label>
                <input type="text" id="stack-input" placeholder="Cth: 88" maxlength="4" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 120px; font-weight: 600;">
            </div>
            <div style="display: flex; gap: 8px; align-items: flex-end; margin-top: 18px;">
                <button class="btn" id="btn-push-top" style="background: var(--primary-indigo); color: #fff; padding: 10px 12px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Push Top</button>
                <button class="btn" id="btn-pop-top" style="background: #E11D48; color: #fff; padding: 10px 12px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Pop Top</button>
                <div style="width:2px; height:35px; background:var(--border-color); margin:0 4px;"></div>
                <button class="btn" id="btn-push-bottom" style="background: var(--secondary-mint); color: #fff; padding: 10px 12px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Push Bottom</button>
                <button class="btn" id="btn-pop-bottom" style="background: var(--accent-amber); color: #fff; padding: 10px 12px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Pop Bottom</button>
                <button class="btn" id="btn-clear-stack" style="background: #fff; border: 1px solid var(--border-color); padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset</button>
            </div>
        `;
    } else {
      // Mode Standar (Array-Based, Dynamic, Circular)
      controlsHtml = `
            <div style="display: flex; flex-direction: column; gap: 4px;">
                <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">INPUT DATA BARU:</label>
                <input type="text" id="stack-input" placeholder="Cth: 24" maxlength="4" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 120px; font-weight: 600;">
            </div>
            <div style="display: flex; gap: 8px; align-items: flex-end; margin-top: 18px;">
                <button class="btn" id="btn-push" style="background: var(--primary-indigo); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Push (Top)</button>
                <button class="btn" id="btn-pop" style="background: #E11D48; color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Pop (Top)</button>
                <button class="btn" id="btn-clear-stack" style="background: #fff; border: 1px solid var(--border-color); padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset</button>
            </div>
            ${this.variant === "Circular Stack" ? '<div style="font-size:11px; color:var(--accent-amber); font-weight:700; margin-left:auto; align-self:center;">*Data lama akan tertimpa otomatis jika penuh.</div>' : ""}
        `;
    }

    containerEl.innerHTML = `
            <div class="animator-container">
                <div class="controls-bar" style="background: var(--bg-main); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
                    ${controlsHtml}
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; margin: 12px 4px 4px;">
                    <span style="font-size: 13px; color: var(--text-secondary);">Mode Animasi Aktif: <b style="color: var(--primary-indigo);">${this.variant}</b></span>
                    <span style="font-size: 12px; color: var(--text-muted);" id="stack-counter">Kapasitas Tumpukan: ${this.items.length}/${this.variant === "Dynamic Stack" ? this.limit : this.limit}</span>
                </div>

                <div class="stage-viewport" id="stack-stage" style="min-height: 320px; background: #fff; border: 2px dashed var(--border-color); border-radius: 12px; padding: 32px; display: flex; flex-direction: column-reverse; align-items: center; justify-content: flex-start; gap: 8px; overflow-y: auto;">
                </div>
            </div>
        `;

    this.bindEvents();
    this.render();
  },

  bindEvents() {
    const input = document.getElementById("stack-input");

    // Global Reset
    document
      .getElementById("btn-clear-stack")
      ?.addEventListener("click", () => {
        this.items = [];
        this.redoItems = [];
        if (this.variant === "Dynamic Stack") this.limit = 2;
        this.render();
      });

    if (this.variant === "Undo-Redo Stack") {
      document.getElementById("btn-action")?.addEventListener("click", () => {
        const val = input.value.trim() || `Aksi ${this.items.length + 1}`;
        if (this.items.length >= this.limit) return alert("Undo Stack Penuh!");
        this.items.push({ id: Date.now(), val: val });
        this.redoItems = []; // Aksi baru mematikan masa depan (redo dibersihkan)
        this.render();
        input.value = "";
        input.focus();
      });

      document.getElementById("btn-undo")?.addEventListener("click", () => {
        if (this.items.length === 0)
          return alert("Tidak ada aksi untuk di-Undo!");
        const popped = this.items.pop();
        this.redoItems.push(popped);
        this.render();
      });

      document.getElementById("btn-redo")?.addEventListener("click", () => {
        if (this.redoItems.length === 0)
          return alert("Tidak ada aksi untuk di-Redo!");
        const popped = this.redoItems.pop();
        this.items.push(popped);
        this.render();
      });
    } else if (this.variant === "Double-Ended Stack") {
      document.getElementById("btn-push-top")?.addEventListener("click", () => {
        if (this.items.length >= this.limit)
          return alert("Stack Overflow (Top)!");
        this.items.push({
          id: Date.now(),
          val: input.value.trim() || Math.floor(Math.random() * 89) + 10,
        });
        this.render();
        input.value = "";
        input.focus();
      });
      document.getElementById("btn-pop-top")?.addEventListener("click", () => {
        if (this.items.length === 0) return alert("Stack Underflow!");
        this.items.pop();
        this.render();
      });
      document
        .getElementById("btn-push-bottom")
        ?.addEventListener("click", () => {
          if (this.items.length >= this.limit)
            return alert("Stack Overflow (Bottom)!");
          this.items.unshift({
            id: Date.now(),
            val: input.value.trim() || Math.floor(Math.random() * 89) + 10,
          });
          this.render();
          input.value = "";
          input.focus();
        });
      document
        .getElementById("btn-pop-bottom")
        ?.addEventListener("click", () => {
          if (this.items.length === 0) return alert("Stack Underflow!");
          this.items.shift();
          this.render();
        });
    } else {
      // Standard Push (Array, Circular, Dynamic)
      document
        .getElementById("btn-push")
        ?.addEventListener("click", async () => {
          const val = input.value.trim() || Math.floor(Math.random() * 89) + 10;

          if (this.variant === "Dynamic Stack") {
            if (this.items.length >= this.limit) {
              this.limit *= 2; // GANDAKAN KAPASITAS!
              this.render(); // Render animasi perluasan ruang
              await new Promise((r) => setTimeout(r, 600)); // Delay visual efek
            }
            this.items.push({ id: Date.now(), val: val });
          } else if (this.variant === "Circular Stack") {
            if (this.items.length >= this.limit) {
              this.items.shift(); // Buang yang paling bawah (ditimpa)
            }
            this.items.push({ id: Date.now(), val: val });
          } else {
            // Array-Based Stack biasa
            if (this.items.length >= this.limit)
              return alert("Stack Overflow!");
            this.items.push({ id: Date.now(), val: val });
          }

          this.render();
          input.value = "";
          input.focus();
        });

      // Standard Pop
      document.getElementById("btn-pop")?.addEventListener("click", () => {
        if (this.items.length === 0) return alert("Stack Underflow!");
        this.items.pop();

        // Opsional: Dynamic stack menyusut kembali jika dirasa perlu,
        // tapi secara standar DSA, dynamic array jarang menyusut otomatis kecuali threshold tertentu (ex: < 25%).
        // Di sini kita biarkan membesarnya permanen sebagai fokus edukasi.
        this.render();
      });
    }
  },

  render() {
    const stage = document.getElementById("stack-stage");
    const counter = document.getElementById("stack-counter");
    if (!stage) return;

    if (counter)
      counter.innerText = `Kapasitas Tumpukan: ${this.items.length}/${this.limit}`;

    // === RENDER KHUSUS UNDO-REDO STACK ===
    if (this.variant === "Undo-Redo Stack") {
      stage.style.flexDirection = "row";
      stage.style.alignItems = "flex-end";
      stage.style.padding = "20px";

      const renderSubStack = (arr, title, emptyMsg, badgeColor, badgeLabel) => {
        let html = `<div style="flex:1; display:flex; flex-direction:column-reverse; align-items:center; gap:8px; border-right:${title.includes("Undo") ? "2px dashed var(--border-color)" : "none"}; padding:0 20px;">`;

        // Header Judul Stack
        html += `<div style="width:100%; text-align:center; padding-bottom:12px; margin-bottom:auto; color:var(--text-muted); font-weight:800; border-bottom:1px solid var(--border-color);">${title}</div>`;

        if (arr.length === 0) {
          html += `<div style="color:var(--border-color); padding:40px 0; font-weight:600;">${emptyMsg}</div>`;
        } else {
          arr.forEach((item, index) => {
            const isTop = index === arr.length - 1;
            html += `
                        <div style="width: 100%; border: 2px solid ${isTop ? badgeColor : "var(--primary-indigo)"}; border-radius: 8px; background: #fff; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); animation: popIn 0.25s ease;">
                            <span style="font-size: 15px; font-weight: 700; color: var(--text-primary); text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${item.val}</span>
                            ${isTop ? `<span style="background: ${badgeColor}; color: #fff; font-size: 10px; padding: 2px 8px; border-radius: 12px; font-weight: 700;">${badgeLabel}</span>` : ""}
                        </div>`;
          });
        }
        html += `</div>`;
        return html;
      };

      stage.innerHTML =
        renderSubStack(
          this.items,
          "UNDO STACK (Riwayat)",
          "Belum ada aksi.",
          "var(--accent-amber)",
          "TOP",
        ) +
        renderSubStack(
          this.redoItems,
          "REDO STACK (Masa Depan)",
          "Redo kosong.",
          "var(--secondary-mint)",
          "TOP",
        );
      return;
    }

    // === RENDER STANDAR VERTICAL (Array, Dynamic, Double, Circular) ===
    stage.style.flexDirection = "column-reverse";
    stage.style.alignItems = "center";

    if (this.items.length === 0 && this.variant !== "Dynamic Stack") {
      stage.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 200px; color: var(--text-muted);">
                    <span class="material-symbols-rounded" style="font-size: 48px; opacity: 0.5;">layers_clear</span>
                    <p style="font-size: 14px; font-weight: 500; margin: 0;">Stack masih kosong.</p>
                </div>`;
      return;
    }

    let html = "";

    // Khusus Dynamic Stack, kita render juga slot-slot kosong untuk memperlihatkan batasan kapasitas memorinya
    if (this.variant === "Dynamic Stack") {
      for (let i = 0; i < this.limit; i++) {
        const item = this.items[i];
        if (item) {
          const isTop = i === this.items.length - 1;
          html += `
                    <div style="width: 280px; border: 2px solid ${isTop ? "var(--secondary-mint)" : "var(--primary-indigo)"}; border-radius: 8px; background: #fff; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); animation: popIn 0.25s ease; flex-shrink: 0;">
                        <span style="font-size: 18px; font-weight: 700; color: var(--text-primary);">${item.val}</span>
                        ${isTop ? `<span style="background: var(--secondary-mint); color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 12px; font-weight: 700;">TOP POINTER</span>` : `<span style="color: var(--text-muted); font-size: 11px; font-family: monospace;">Index [${i}]</span>`}
                    </div>`;
        } else {
          html += `
                    <div style="width: 280px; border: 2px dashed var(--border-color); border-radius: 8px; background: transparent; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; flex-shrink: 0;">
                        <span style="font-size: 16px; font-weight: 700; color: var(--border-color);">...</span>
                        <span style="color: var(--border-color); font-size: 11px; font-family: monospace;">Alokasi [${i}]</span>
                    </div>`;
        }
      }
    } else {
      // Render varian reguler
      html = this.items
        .map((item, index) => {
          const isTop = index === this.items.length - 1;
          const isBottom = index === 0;

          let badgeHtml = `<span style="color: var(--text-muted); font-size: 11px; font-family: monospace;">Index [${index}]</span>`;

          if (this.variant === "Double-Ended Stack") {
            if (isTop && isBottom) {
              badgeHtml = `<span style="background: var(--primary-indigo); color: #fff; font-size: 10px; padding: 2px 8px; border-radius: 12px; font-weight: 700;">TOP & BOTTOM</span>`;
            } else if (isTop) {
              badgeHtml = `<span style="background: var(--secondary-mint); color: #fff; font-size: 10px; padding: 2px 8px; border-radius: 12px; font-weight: 700;">TOP POINTER</span>`;
            } else if (isBottom) {
              badgeHtml = `<span style="background: var(--accent-amber); color: #fff; font-size: 10px; padding: 2px 8px; border-radius: 12px; font-weight: 700;">BOTTOM POINTER</span>`;
            }
          } else {
            if (isTop)
              badgeHtml = `<span style="background: var(--secondary-mint); color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 12px; font-weight: 700;">TOP POINTER</span>`;
          }

          return `
                <div style="width: 280px; border: 2px solid ${isTop ? "var(--secondary-mint)" : isBottom && this.variant === "Double-Ended Stack" ? "var(--accent-amber)" : "var(--primary-indigo)"}; border-radius: 8px; background: #fff; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); animation: popIn 0.25s ease; flex-shrink: 0;">
                    <span style="font-size: 18px; font-weight: 700; color: var(--text-primary);">${item.val}</span>
                    ${badgeHtml}
                </div>`;
        })
        .join("");
    }

    stage.innerHTML = html;
  },
};

// ==========================================
// 3. QUEUE ANIMATOR ENGINE (VISUAL PRE_BUILT PRO)
// ==========================================
export const QueueAnimator = {
  items: [],
  variant: "Linear Queue",
  limit: 6,

  circularCapacity: 6,
  circularBuffer: new Array(6).fill(null),
  circularFront: -1,
  circularRear: -1,
  circularSize: 0,

  init(containerEl, variantName) {
    if (variantName) this.variant = variantName;

    containerEl.innerHTML = `
            <div class="animator-container">
                <div class="controls-bar" id="queue-controls" style="background: var(--bg-main); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); display: flex; flex-wrap: wrap; gap: 12px; align-items: center; min-height: 84px;"></div>
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin: 12px 4px 4px;">
                    <span style="font-size: 13px; color: var(--text-secondary);">Mode Animasi Aktif: <b style="color: var(--primary-indigo);" id="queue-mode-label">${this.variant}</b></span>
                    <span style="font-size: 12px; color: var(--text-muted);" id="queue-counter">Kapasitas Antrean: 0/${this.limit}</span>
                </div>

                <div class="stage-viewport" id="queue-stage" style="min-height: 300px; background: #fff; border: 2px dashed var(--border-color); border-radius: 12px; padding: 32px; display: flex; align-items: center; justify-content: center; overflow-x: auto;"></div>
            </div>
        `;
    this.renderControls();
    this.render();
  },

  renderControls() {
    const controlsEl = document.getElementById("queue-controls");
    if (!controlsEl) return;

    if (this.variant === "Priority Queue") {
      controlsEl.innerHTML = `
                <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; width: 100%;">
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                        <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">INPUT ANGKA DATA:</label>
                        <input type="number" id="queue-input" placeholder="Cth: 88" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 130px; font-weight: 600;">
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                        <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">ANGKA PRIORITAS (Kustom Bebas):</label>
                        <input type="number" id="priority-input" placeholder="Kosong = Reguler" min="1" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 180px; font-weight: 600;">
                    </div>
                    <button class="btn" id="btn-enqueue" style="background: var(--primary-indigo); color: #fff; padding: 10px 18px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Enqueue</button>
                    <button class="btn" id="btn-dequeue" style="background: var(--accent-amber); color: #fff; padding: 10px 18px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Dequeue (Front)</button>
                    <button class="btn" id="btn-clear-queue" style="margin-left: auto; background: #fff; border: 1px solid var(--border-color); padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset</button>
                </div>`;
    } else if (this.variant.includes("Deque")) {
      controlsEl.innerHTML = `
                <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-end; width: 100%;">
                    <div style="display: flex; flex-direction: column; gap: 4px; margin-right: 8px;">
                        <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">INPUT ANGKA:</label>
                        <input type="number" id="queue-input" placeholder="Cth: 42" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 110px; font-weight: 600;">
                    </div>
                    <button class="btn" id="btn-ins-front" style="background: var(--secondary-mint); color: #fff; padding: 10px 14px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Insert Front</button>
                    <button class="btn" id="btn-ins-rear" style="background: var(--primary-indigo); color: #fff; padding: 10px 14px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Insert Rear</button>
                    <button class="btn" id="btn-del-front" style="background: var(--accent-amber); color: #fff; padding: 10px 14px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Delete Front</button>
                    <button class="btn" id="btn-del-rear" style="background: #E11D48; color: #fff; padding: 10px 14px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Delete Rear</button>
                    <button class="btn" id="btn-clear-queue" style="margin-left: auto; background: #fff; border: 1px solid var(--border-color); padding: 10px 14px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset</button>
                </div>`;
    } else {
      controlsEl.innerHTML = `
                <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end; width: 100%;">
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                        <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">INPUT ANGKA BARU:</label>
                        <input type="number" id="queue-input" placeholder="Cth: 55" style="padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); width: 120px; font-weight: 600;">
                    </div>
                    <button class="btn" id="btn-enqueue" style="background: var(--primary-indigo); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Enqueue (Rear)</button>
                    <button class="btn" id="btn-dequeue" style="background: var(--accent-amber); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">- Dequeue (Front)</button>
                    <button class="btn" id="btn-clear-queue" style="margin-left: auto; background: #fff; border: 1px solid var(--border-color); padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset</button>
                </div>`;
    }
    this.bindEvents();
  },

  bindEvents() {
    const input = document.getElementById("queue-input");
    const priInput = document.getElementById("priority-input");

    document
      .getElementById("btn-clear-queue")
      ?.addEventListener("click", () => {
        this.items = [];
        this.circularBuffer.fill(null);
        this.circularFront = -1;
        this.circularRear = -1;
        this.circularSize = 0;
        this.render();
      });

    document.getElementById("btn-enqueue")?.addEventListener("click", () => {
      const val = input.value.trim()
        ? parseInt(input.value.trim())
        : Math.floor(Math.random() * 89) + 10;
      if (isNaN(val)) return alert("Harap masukkan angka!");

      if (this.variant === "Circular Queue") {
        this.enqueueCircular(val);
      } else if (this.variant === "Priority Queue") {
        const pri =
          priInput && priInput.value.trim() !== ""
            ? parseInt(priInput.value)
            : 999;
        this.enqueuePriority(val, pri);
      } else {
        this.enqueueNormal(val);
      }
      input.value = "";
      input.focus();
    });

    document.getElementById("btn-dequeue")?.addEventListener("click", () => {
      if (this.variant === "Circular Queue") this.dequeueCircular();
      else {
        if (this.items.length === 0) return alert("Antrean sudah kosong!");
        this.items.shift();
        this.render();
      }
    });

    document.getElementById("btn-ins-front")?.addEventListener("click", () => {
      this.insertDeque(
        parseInt(input.value) || Math.floor(Math.random() * 89) + 10,
        "front",
      );
      input.value = "";
    });
    document.getElementById("btn-ins-rear")?.addEventListener("click", () => {
      this.insertDeque(
        parseInt(input.value) || Math.floor(Math.random() * 89) + 10,
        "rear",
      );
      input.value = "";
    });
    document.getElementById("btn-del-front")?.addEventListener("click", () => {
      if (this.items.length > 0) {
        this.items.shift();
        this.render();
      }
    });
    document.getElementById("btn-del-rear")?.addEventListener("click", () => {
      if (this.items.length > 0) {
        this.items.pop();
        this.render();
      }
    });
  },

  enqueueNormal(val) {
    if (this.items.length >= this.limit) return alert("Queue Overflow!");
    this.items.push({ id: Date.now(), value: val, priority: null });
    this.render();
  },

  enqueuePriority(val, priority) {
    if (this.items.length >= this.limit) return alert("Queue Overflow!");
    const newItem = { id: Date.now(), value: val, priority: priority };
    let inserted = false;
    for (let i = 0; i < this.items.length; i++) {
      if (newItem.priority < this.items[i].priority) {
        this.items.splice(i, 0, newItem);
        inserted = true;
        break;
      }
    }
    if (!inserted) this.items.push(newItem);
    this.render();
  },

  enqueueCircular(val) {
    if (this.circularSize === this.circularCapacity)
      return alert("Circular Queue Overflow!");
    if (this.circularFront === -1) {
      this.circularFront = 0;
      this.circularRear = 0;
    } else {
      this.circularRear = (this.circularRear + 1) % this.circularCapacity;
    }
    this.circularBuffer[this.circularRear] = val;
    this.circularSize++;
    this.render();
  },

  dequeueCircular() {
    if (this.circularSize === 0) return alert("Circular Queue Underflow!");
    this.circularBuffer[this.circularFront] = null;
    this.circularSize--;
    if (this.circularSize === 0) {
      this.circularFront = -1;
      this.circularRear = -1;
    } else {
      this.circularFront = (this.circularFront + 1) % this.circularCapacity;
    }
    this.render();
  },

  insertDeque(val, pos) {
    if (this.items.length >= this.limit) return alert("Queue Overflow!");
    const ni = { id: Date.now(), value: val, priority: null };
    pos === "front" ? this.items.unshift(ni) : this.items.push(ni);
    this.render();
  },

  render() {
    const stage = document.getElementById("queue-stage");
    const counter = document.getElementById("queue-counter");
    if (!stage) return;

    // --- RENDER LUXURY CIRCULAR QUEUE GRID ---
    if (this.variant === "Circular Queue") {
      if (counter)
        counter.innerText = `Petak Terisi: ${this.circularSize}/${this.circularCapacity}`;

      const renderSlot = (idx) => {
        const val = this.circularBuffer[idx];
        const isFront = idx === this.circularFront && val !== null;
        const isRear = idx === this.circularRear && val !== null;
        let badge = "";
        if (isFront && isRear)
          badge = `<span style="background: var(--primary-indigo); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-top: 4px;">FRONT & REAR</span>`;
        else if (isFront)
          badge = `<span style="background: var(--secondary-mint); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-top: 4px;">FRONT (Out)</span>`;
        else if (isRear)
          badge = `<span style="background: var(--accent-amber); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-top: 4px;">REAR (In)</span>`;

        const borderC = isFront
          ? "var(--secondary-mint)"
          : isRear
            ? "var(--accent-amber)"
            : "var(--border-color)";
        return `
                    <div style="width: 130px; height: 95px; border: 2px ${val !== null ? "solid" : "dashed"} ${borderC}; border-radius: 10px; background: ${val !== null ? "#fff" : "var(--bg-main)"}; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; box-shadow: 0 4px 6px rgba(0,0,0,0.03);">
                        <span style="position: absolute; top: 6px; left: 8px; font-size: 10px; font-weight: 700; color: var(--text-muted); font-family: monospace;">Petak #${idx}</span>
                        ${val !== null ? `<span style="font-size: 20px; font-weight: 800; color: var(--text-primary); margin-top: 8px;">${val}</span>${badge}` : `<span style="font-size: 12px; font-weight: 600; color: var(--text-muted); margin-top: 8px;">[ Kosong ]</span>`}
                    </div>`;
      };

      stage.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 10px;">
                    <div style="display: flex; align-items: center; gap: 12px;">${renderSlot(0)}<span style="font-size: 20px; font-weight: 800; color: var(--primary-indigo);">➔</span>${renderSlot(1)}<span style="font-size: 20px; font-weight: 800; color: var(--primary-indigo);">➔</span>${renderSlot(2)}</div>
                    <div style="display: flex; justify-content: space-between; width: 100%; padding: 0 55px;"><span style="font-size: 24px; font-weight: 800; color: var(--accent-amber);">⬆ (Loop)</span><span style="font-size: 24px; font-weight: 800; color: var(--primary-indigo);">⬇</span></div>
                    <div style="display: flex; align-items: center; gap: 12px;">${renderSlot(5)}<span style="font-size: 20px; font-weight: 800; color: var(--primary-indigo);">⬅</span>${renderSlot(4)}<span style="font-size: 20px; font-weight: 800; color: var(--primary-indigo);">⬅</span>${renderSlot(3)}</div>
                </div>`;
      return;
    }

    // --- RENDER LINEAR, PRIORITY & DEQUE LUXURY LAYOUT ---
    if (counter)
      counter.innerText = `Kapasitas Antrean: ${this.items.length}/${this.limit}`;
    if (this.items.length === 0) {
      stage.innerHTML = `<div style="text-align: center; color: var(--text-muted);"><span class="material-symbols-rounded" style="font-size: 48px; opacity: 0.5;">linear_scale</span><p style="font-weight:500;">Antrean kosong (0 Item).</p></div>`;
      return;
    }

    let html = "";
    this.items.forEach((item, index) => {
      const isFront = index === 0;
      const isRear = index === this.items.length - 1;
      let badgeHtml = "";
      if (isFront && isRear)
        badgeHtml = `<span style="background: var(--primary-indigo); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: 700;">FRONT / REAR</span>`;
      else if (isFront)
        badgeHtml = `<span style="background: var(--secondary-mint); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: 700;">FRONT</span>`;
      else if (isRear)
        badgeHtml = `<span style="background: var(--accent-amber); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: 700;">REAR</span>`;

      let priBadge = "";
      if (this.variant === "Priority Queue" && item.priority !== null) {
        if (item.priority === 999) {
          priBadge = `<span style="background: var(--border-color); color: var(--text-secondary); font-size: 10px; padding: 3px 8px; border-radius: 12px; font-weight: 700; margin-bottom: 4px;">Reguler</span>`;
        } else {
          let priColor = "var(--primary-indigo)";
          if (item.priority <= 5) priColor = "#E11D48"; // Warna merah mencolok untuk prioritas sangat tinggi
          priBadge = `<span style="background: ${priColor}; color: #fff; font-size: 10px; padding: 3px 8px; border-radius: 12px; font-weight: 700; margin-bottom: 4px;">Pri: ${item.priority}</span>`;
        }
      }

      html += `
                <div style="display: flex; align-items: center; animation: popIn 0.25s ease;">
                    <div style="min-width: 125px; border: 2px solid ${isFront ? "var(--secondary-mint)" : isRear ? "var(--accent-amber)" : "var(--border-color)"}; border-radius: 8px; background: #fff; padding: 14px 12px; display: flex; flex-direction: column; align-items: center; gap: 4px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        ${priBadge}
                        <span style="font-size: 20px; font-weight: 800; color: var(--text-primary); text-align: center;">${item.value}</span>
                        ${badgeHtml}
                    </div>
                    ${!isRear ? `<div style="padding: 0 8px; color: var(--text-muted); font-weight: 800; font-size: 18px;">➔</div>` : ""}
                </div>`;
    });
    stage.innerHTML = html;
  },
};

// ==========================================
// 4. BINARY TREE ANIMATOR ENGINE (SYMMETRIC PRO)
// ==========================================
export const BinaryTreeAnimator = {
  root: null,
  nodeCount: 0,
  variant: "Binary Search Tree (BST)",
  maxDepth: 3,
  init(containerEl, variantName) {
    if (variantName) this.variant = variantName;
    containerEl.innerHTML = `
            <div class="animator-container">
                <div class="controls-bar" style="background: var(--bg-main); padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); display: flex; gap: 12px; align-items: flex-end;">
                    <div style="display: flex; flex-direction: column; gap: 4px;"><label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">INPUT ANGKA:</label><input type="number" id="tree-input" placeholder="Cth: 50" style="padding: 10px; border-radius: 8px; border: 1px solid var(--border-color); width: 120px; font-weight: 600;"></div>
                    <button class="btn" id="btn-insert-tree" style="background: var(--primary-indigo); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">+ Insert Node</button>
                    <button class="btn" id="btn-sample-tree" style="background: var(--secondary-mint); color: #fff; padding: 10px 16px; border-radius: 8px; font-weight: 600; border: none; cursor: pointer;">⚡ Auto Sample</button>
                    <button class="btn" id="btn-clear-tree" style="background: #fff; border: 1px solid var(--border-color); padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer;">Reset Tree</button>
                </div>
                <div class="stage-viewport" id="tree-stage" style="min-height: 380px; background: #fff; border: 2px dashed var(--border-color); border-radius: 12px; padding: 40px 20px; display: flex; flex-direction: column; align-items: center; overflow-x: auto;"></div>
            </div>`;
    this.bindEvents();
    this.render();
  },
  bindEvents() {
    const inp = document.getElementById("tree-input");
    document.getElementById("btn-insert-tree").onclick = () => {
      const v = parseInt(inp.value);
      if (!isNaN(v)) this.insertNode(v);
      inp.value = "";
    };
    document.getElementById("btn-sample-tree").onclick = () => {
      this.root = null;
      this.nodeCount = 0;
      [50, 30, 70, 20, 40, 60, 80].forEach((v) =>
        this.insertBST(this.root, v, 0, true),
      );
      this.render();
    };
    document.getElementById("btn-clear-tree").onclick = () => {
      this.root = null;
      this.nodeCount = 0;
      this.render();
    };
  },
  insertNode(val) {
    if (this.nodeCount >= 15) return alert("Batas maksimal node!");
    this.insertBST(this.root, val, 0, false);
    this.render();
  },
  insertBST(node, val, depth, isSilent) {
    if (depth > this.maxDepth) {
      if (!isSilent) alert("Batas kedalaman!");
      return node;
    }
    if (this.root === null) {
      this.root = { value: val, left: null, right: null };
      this.nodeCount++;
      return;
    }
    if (node === null) {
      this.nodeCount++;
      return { value: val, left: null, right: null };
    }
    if (val < node.value)
      node.left = this.insertBST(node.left, val, depth + 1, isSilent);
    else if (val > node.value)
      node.right = this.insertBST(node.right, val, depth + 1, isSilent);
    return node;
  },
  renderTreeDOM(node) {
    if (!node) return "";
    const hL = node.left !== null;
    const hR = node.right !== null;
    let ch = "";
    if (hL || hR) {
      ch = `
                <div style="width: 2px; height: 16px; background: var(--primary-indigo); margin: 0 auto;"></div>
                <div style="display: flex; width: 100%; justify-content: center; position: relative;">
                    <div style="position: absolute; top: 0; left: 25%; right: 25%; height: 2px; background: var(--primary-indigo);"></div>
                    <div style="flex: 1; display: flex; flex-direction: column; align-items: center;"><div style="width: 2px; height: 16px; background: ${hL ? "var(--primary-indigo)" : "transparent"};"></div>${hL ? this.renderTreeDOM(node.left) : `<div style="width:32px; height:32px; border:1px dashed var(--border-color); border-radius:50%; margin-top: 18px; opacity:0.5;"></div>`}</div>
                    <div style="flex: 1; display: flex; flex-direction: column; align-items: center;"><div style="width: 2px; height: 16px; background: ${hR ? "var(--primary-indigo)" : "transparent"};"></div>${hR ? this.renderTreeDOM(node.right) : `<div style="width:32px; height:32px; border:1px dashed var(--border-color); border-radius:50%; margin-top: 18px; opacity:0.5;"></div>`}</div>
                </div>`;
    }
    return `<div style="display: flex; flex-direction: column; align-items: center; width: 100%; animation: popIn 0.3s ease;"><div style="min-width: 52px; height: 52px; border: 3px solid var(--primary-indigo); border-radius: 50%; background: #fff; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: var(--text-primary); box-shadow: 0 4px 10px rgba(0,0,0,0.08); z-index: 2;">${node.value}</div>${ch}</div>`;
  },
  render() {
    const st = document.getElementById("tree-stage");
    if (!st) return;
    if (this.root === null) {
      st.innerHTML = `<div style="color:var(--text-muted); text-align:center;"><p>Binary Tree masih kosong.</p></div>`;
      return;
    }
    st.innerHTML = `<div style="width: 100%; max-width: 900px; padding: 10px 0;">${this.renderTreeDOM(this.root)}</div>`;
  },
};

// ==========================================
// 5. GRAPH ANIMATOR ENGINE (BUG-FREE & PERFECT UI)
// ==========================================
export const GraphAnimator = {
  nodes: [
    { id: "A", x: 200, y: 60 },
    { id: "B", x: 350, y: 150 },
    { id: "C", x: 290, y: 320 },
    { id: "D", x: 110, y: 320 },
    { id: "E", x: 50, y: 150 },
  ],
  matrix: [
    [0, 4, 0, 0, 2], // A
    [4, 0, 3, 0, 0], // B
    [0, 3, 0, 5, 0], // C
    [0, 0, 5, 0, 7], // D
    [2, 0, 0, 7, 0], // E
  ],
  variant: "Weighted Graph",
  isAnimating: false,
  animId: 0,
  dragNode: null,
  offsetX: 0,
  offsetY: 0,
  hasMoved: false,
  selectedNodeForConnection: null,

  init(containerEl, variantName) {
    this.variant = variantName || "Adjacency Matrix";
    this.isAnimating = false;
    this.selectedNodeForConnection = null;
    this.animId++;

    containerEl.innerHTML = `
            <div class="animator-container">
                <div class="controls-bar" style="background: var(--bg-main); padding: 16px 20px; border-radius: 12px; border: 1px solid var(--border-color); margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; gap: 16px;">
                    <div id="graph-status-text"></div>
                    <button class="btn" id="btn-add-node" style="background: var(--secondary-mint); color: #fff; padding: 8px 16px; border-radius: 8px; font-weight: 700; border: none; cursor: pointer; display: flex; align-items: center; gap: 6px;">
                        <span class="material-symbols-rounded" style="font-size: 18px;">add_circle</span> Tambah Titik
                    </button>
                </div>
                <div style="display: flex; gap: 24px; height: 530px;">
                    <div id="graph-canvas-area" style="flex: 1.3; background: #fff; border: 2px solid var(--border-color); border-radius: 12px; position: relative; overflow: hidden; box-shadow: inset 0 0 20px rgba(0,0,0,0.02);">
                        <svg id="graph-svg" style="width: 100%; height: 100%; position: absolute; top: 0; left: 0; pointer-events: none;"></svg>
                        <div id="nodes-layer" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></div>
                    </div>
                    <div id="graph-side-panel" style="flex: 1; background: var(--surface-card); border: 2px solid var(--border-color); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; overflow: hidden;"></div>
                </div>
            </div>`;

    document.getElementById("btn-add-node").onclick = () => this.addNewNode();
    this.renderTopInfo();
    this.renderSidePanel();
    this.renderGraphVisuals();
    this.bindCanvasEvents();
  },

  addNewNode() {
    if (this.nodes.length >= 26) return alert("Batas maksimal titik tercapai!");
    const nextLetter = String.fromCharCode(65 + this.nodes.length);
    const canvas = document.getElementById("graph-canvas-area");
    const w = canvas ? canvas.clientWidth : 400;
    const h = canvas ? canvas.clientHeight : 400;
    const rx = Math.floor(Math.random() * (w - 120)) + 60;
    const ry = Math.floor(Math.random() * (h - 120)) + 60;

    this.nodes.push({ id: nextLetter, x: rx, y: ry });
    this.matrix.forEach((row) => row.push(0));
    this.matrix.push(new Array(this.nodes.length).fill(0));

    this.renderSidePanel();
    this.renderGraphVisuals();
  },

  bindCanvasEvents() {
    const canvas = document.getElementById("graph-canvas-area");
    if (!canvas) return;

    canvas.onmousedown = (e) => {
      const targetNode = e.target.closest(".graph-node");
      if (targetNode) {
        const nodeId = targetNode.dataset.id;
        this.dragNode = this.nodes.find((n) => n.id === nodeId);
        if (this.dragNode) {
          const rect = canvas.getBoundingClientRect();
          this.offsetX = e.clientX - rect.left - this.dragNode.x;
          this.offsetY = e.clientY - rect.top - this.dragNode.y;
          this.hasMoved = false;
          targetNode.style.cursor = "grabbing";
        }
      }
    };

    window.onmousemove = (e) => {
      if (!this.dragNode) return;
      this.hasMoved = true;
      const rect = canvas.getBoundingClientRect();
      let newX = e.clientX - rect.left - this.offsetX;
      let newY = e.clientY - rect.top - this.offsetY;
      newX = Math.max(25, Math.min(newX, rect.width - 25));
      newY = Math.max(25, Math.min(newY, rect.height - 25));

      this.dragNode.x = newX;
      this.dragNode.y = newY;
      this.renderGraphVisuals();
    };

    window.onmouseup = () => {
      if (this.dragNode) {
        const el = document.getElementById(`node-${this.dragNode.id}`);
        if (el) el.style.cursor = "grab";
        if (!this.hasMoved) this.handleNodeClickConnection(this.dragNode.id);
        this.dragNode = null;
      }
    };
  },

  handleNodeClickConnection(nodeId) {
    if (this.isAnimating) return;
    if (this.selectedNodeForConnection === null) {
      this.selectedNodeForConnection = nodeId;
      const el = document.getElementById(`node-${nodeId}`);
      if (el) {
        el.style.borderColor = "var(--accent-amber)";
        el.style.background = "var(--amber-light)";
        el.style.transform = "scale(1.1)";
      }
    } else {
      const startId = this.selectedNodeForConnection;
      const endId = nodeId;
      this.selectedNodeForConnection = null;

      if (startId === endId) {
        this.renderGraphVisuals();
        return;
      }

      const i = this.nodes.findIndex((n) => n.id === startId);
      const j = this.nodes.findIndex((n) => n.id === endId);

      if (this.matrix[i][j] > 0) {
        this.matrix[i][j] = 0;
        this.matrix[j][i] = 0;
      } else {
        const inputWeight = prompt(
          `Jarak rute dari ${startId} ke ${endId} (Angka):`,
          "5",
        );
        if (inputWeight === null) {
          this.renderGraphVisuals();
          return;
        }
        const weightVal = parseInt(inputWeight) || 5;
        if (weightVal <= 0) {
          alert("Harus angka positif!");
          this.renderGraphVisuals();
          return;
        }
        this.matrix[i][j] = weightVal;
        this.matrix[j][i] = weightVal;
      }
      this.renderSidePanel();
      this.renderGraphVisuals();
    }
  },

  renderTopInfo() {
    const textContainer = document.getElementById("graph-status-text");
    if (!textContainer) return;
    let label = `<span style="font-weight:800; color:var(--primary-indigo);">INTERAKSI VISUAL:</span>`;
    let desc = `Geser titik bebas. <b>Klik dua titik secara berurutan</b> untuk menyambung/memutus garis rute (Edge).`;
    textContainer.innerHTML = `${label} <span style="font-size:13px; color:var(--text-muted); margin-left:8px;">${desc}</span>`;
  },

  renderSidePanel() {
    this.isAnimating = false;
    const panel = document.getElementById("graph-side-panel");
    if (!panel) return;
    const nodeOptions = this.nodes
      .map((n) => `<option value="${n.id}">Titik ${n.id}</option>`)
      .join("");

    let tableSection = `
            <div style="flex: 1; min-height: 100px; overflow: auto; border: 1px solid var(--border-color); border-radius: 8px;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead style="position: sticky; top: 0; background: var(--bg-main); z-index: 10;">
                        <tr>
                            <th style="width: 36px; height: 36px; padding: 0; border-bottom: 2px solid var(--border-color); border-right: 2px solid var(--border-color);"></th>
                            ${this.nodes.map((n) => `<th style="width: 36px; height: 36px; padding: 0; border-bottom: 2px solid var(--border-color); text-align: center; vertical-align: middle; font-size: 13px;">${n.id}</th>`).join("")}
                        </tr>
                    </thead>
                    <tbody>`;

    this.matrix.forEach((row, i) => {
      tableSection += `<tr><td style="width: 36px; height: 36px; padding: 0; font-weight: 800; background: var(--bg-main); border-right: 2px solid var(--border-color); border-bottom: 1px solid var(--border-color); position: sticky; left: 0; z-index: 9; text-align: center; vertical-align: middle; font-size: 13px;">${this.nodes[i].id}</td>`;
      row.forEach((cell, j) => {
        if (i === j) {
          // Cell statis (angka 0)
          tableSection += `<td style="width: 36px; height: 36px; padding: 0; border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-muted); text-align: center; vertical-align: middle; font-size: 13px;">0</td>`;
        } else {
          // Cell dinamis (Input). Line-height diset ke 36px persis tinggi cell agar teks sempurna di tengah
          tableSection += `<td style="width: 36px; height: 36px; padding: 0; border: 1px solid var(--border-color); background: #fff; vertical-align: middle;">
                        <input type="number" class="matrix-input" data-i="${i}" data-j="${j}" value="${cell}" min="0" max="99" style="width: 100%; height: 36px; display: block; box-sizing: border-box; margin: 0; padding: 0; line-height: 36px; text-align: center; border: none; outline: none; font-weight: 800; font-size: 13px; font-family: inherit; color:${cell > 0 ? "var(--primary-indigo)" : "var(--text-muted)"}; background: transparent; cursor: pointer;">
                    </td>`;
        }
      });
      tableSection += `</tr>`;
    });
    tableSection += `</tbody></table></div>`;

    let controlsSection = "";
    if (this.variant === "Weighted Graph") {
      controlsSection = `
                <div style="flex-shrink: 0; margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; gap: 8px;">
                        <div style="flex: 1;">
                            <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">DARI TITIK:</label>
                            <select id="path-start" class="graph-dropdown">${nodeOptions}</select>
                        </div>
                        <div style="flex: 1;">
                            <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">TUJUAN:</label>
                            <select id="path-end" class="graph-dropdown"><option value="D" selected>Titik D</option>${nodeOptions}</select>
                        </div>
                    </div>
                    <button class="btn" id="btn-path" style="background: var(--accent-amber); color: #fff; padding: 12px; border: none; border-radius: 6px; font-weight: 800; cursor: pointer;">⚡ CARI RUTE TERPENDEK (DIJKSTRA)</button>
                </div>`;
    } else if (this.variant.includes("BFS") || this.variant.includes("DFS")) {
      const isBFS = this.variant.includes("BFS");
      controlsSection = `
                <div style="flex-shrink: 0; margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
                    <label style="font-size: 11px; font-weight: 700; color: var(--text-muted);">PILIH TITIK AWAL:</label>
                    <select id="start-node" class="graph-dropdown">${nodeOptions}</select>
                    <button class="btn" id="btn-run" style="background: ${isBFS ? "var(--secondary-mint)" : "var(--primary-indigo)"}; color: #fff; padding: 12px; border: none; border-radius: 6px; font-weight: 800; cursor: pointer;">
                        ▶ JALANKAN ${isBFS ? "BFS (MENYEBAR)" : "DFS (MENDALAM)"}
                    </button>
                </div>`;
    } else {
      controlsSection = `
                <div style="flex-shrink: 0; margin-top: 12px; padding: 10px; background: var(--bg-main); border-radius: 8px; font-size: 12px; color: var(--text-muted); text-align: center; border: 1px dashed var(--border-color);">
                    Mode Adjacency Matrix.<br>Angka di tabel sinkron dengan garis kanvas.
                </div>`;
    }

    const logSection = `
            <div id="algo-log" style="flex-shrink: 0; height: 160px; background: #0f172a; border-radius: 8px; padding: 14px; font-family: monospace; font-size: 12.5px; color: #cbd5e1; overflow-y: auto; border: 2px solid #334155; margin-top: 12px; line-height: 1.6; box-shadow: inset 0 2px 8px rgba(0,0,0,0.3);">
                Menunggu perintah simulasi...
            </div>`;

    // CSS tambahan untuk menghancurkan spinner bawaan input tipe number
    panel.innerHTML =
      `<style>
                               .graph-dropdown { width: 100%; padding: 8px; border-radius: 6px; border: 1px solid var(--border-color); font-weight: 600; background: #fff; }
                               .matrix-input::-webkit-outer-spin-button,
                               .matrix-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
                               .matrix-input[type=number] { -moz-appearance: textfield; }
                           </style>
                           <h3 style="font-size: 15px; margin: 0 0 8px 0; flex-shrink: 0;">Data Matriks & Kontrol</h3>` +
      tableSection +
      controlsSection +
      (this.variant !== "Adjacency Matrix" ? logSection : "");

    panel.querySelectorAll(".matrix-input").forEach((inp) => {
      inp.addEventListener("change", (e) => {
        const i = parseInt(e.target.dataset.i);
        const j = parseInt(e.target.dataset.j);
        let val = parseInt(e.target.value) || 0;
        if (val < 0) val = 0;
        this.matrix[i][j] = val;
        this.matrix[j][i] = val;
        this.renderSidePanel();
        this.renderGraphVisuals();
      });
    });

    if (document.getElementById("path-start")) {
      const resetFn = () => {
        this.isAnimating = false;
        this.animId++;
        this.resetAllColors();
        document.getElementById("algo-log").innerHTML =
          "Titik diubah. Menunggu perintah...";
      };
      document.getElementById("path-start").addEventListener("change", resetFn);
      document.getElementById("path-end").addEventListener("change", resetFn);

      document.getElementById("btn-path").onclick = () => {
        const s = document.getElementById("path-start").value;
        const e = document.getElementById("path-end").value;
        if (s === e) return alert("Pilih dua titik yang berbeda!");
        this.runDijkstra(s, e);
      };
    } else if (document.getElementById("start-node")) {
      document.getElementById("start-node").addEventListener("change", () => {
        this.isAnimating = false;
        this.animId++;
        this.resetAllColors();
        document.getElementById("algo-log").innerHTML =
          "Titik diubah. Menunggu perintah...";
      });
      document.getElementById("btn-run").onclick = () => {
        const startId = document.getElementById("start-node").value;
        this.variant.includes("BFS")
          ? this.runBFS(startId)
          : this.runDFS(startId);
      };
    }
  },

  renderGraphVisuals() {
    const svg = document.getElementById("graph-svg");
    const nodeLayer = document.getElementById("nodes-layer");
    if (!svg || !nodeLayer) return;
    svg.innerHTML = "";
    nodeLayer.innerHTML = "";

    for (let i = 0; i < this.matrix.length; i++) {
      for (let j = i + 1; j < this.matrix[i].length; j++) {
        const weight = parseInt(this.matrix[i][j]) || 0;
        if (weight > 0 && this.nodes[i] && this.nodes[j]) {
          const n1 = this.nodes[i];
          const n2 = this.nodes[j];
          const edgeId = `edge-${i}-${j}`;

          const weightLabel = `
                        <rect x="${(n1.x + n2.x) / 2 - 14}" y="${(n1.y + n2.y) / 2 - 12}" width="28" height="24" fill="#fff" rx="6" stroke="var(--border-color)"/>
                        <text x="${(n1.x + n2.x) / 2}" y="${(n1.y + n2.y) / 2 + 4}" fill="var(--text-primary)" font-weight="800" font-size="12" text-anchor="middle">${weight}</text>
                    `;
          svg.innerHTML += `<line id="${edgeId}" x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="var(--border-color)" stroke-width="3" style="transition:all 0.2s ease;" />${weightLabel}`;
        }
      }
    }

    this.nodes.forEach((n) => {
      nodeLayer.innerHTML += `<div class="graph-node" data-id="${n.id}" id="node-${n.id}" style="position:absolute; left:${n.x - 24}px; top:${n.y - 24}px; width:48px; height:48px; background:#fff; border:3px solid var(--primary-indigo); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:16px; color:var(--text-primary); cursor:grab; user-select:none; z-index:5; box-shadow:0 4px 8px rgba(0,0,0,0.1); transition: background 0.3s, color 0.3s, border-color 0.3s, transform 0.3s, box-shadow 0.3s;">${n.id}</div>`;
    });
  },

  resetAllColors() {
    this.nodes.forEach((n) => {
      const el = document.getElementById(`node-${n.id}`);
      if (el) {
        el.style.background = "#fff";
        el.style.color = "var(--text-primary)";
        el.style.borderColor = "var(--primary-indigo)";
        el.style.transform = "scale(1)";
        el.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
      }
    });
    const svgLines = document.querySelectorAll("#graph-svg line");
    svgLines.forEach((l) => {
      l.setAttribute("stroke", "var(--border-color)");
      l.setAttribute("stroke-width", "3");
    });
  },

  async delay(ms) {
    return new Promise((res) => setTimeout(res, ms));
  },

  async runDijkstra(startId, endId) {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.animId++;
    const currentRun = this.animId;
    this.resetAllColors();

    const log = document.getElementById("algo-log");
    log.innerHTML = `<span style="color:var(--accent-amber);">[DIJKSTRA ALGORITHM]</span><br>Tugas: Mencari rute <b>${startId} ➔ ${endId}</b><br>`;

    const distances = {};
    const prev = {};
    const unvisited = [];
    this.nodes.forEach((n) => {
      distances[n.id] = Infinity;
      prev[n.id] = null;
      unvisited.push(n.id);
    });
    distances[startId] = 0;

    while (unvisited.length > 0) {
      if (this.animId !== currentRun) return;
      unvisited.sort((a, b) => distances[a] - distances[b]);
      const curr = unvisited.shift();

      if (distances[curr] === Infinity) break;

      const nodeEl = document.getElementById(`node-${curr}`);
      if (nodeEl) {
        nodeEl.style.boxShadow = "0 0 15px var(--accent-amber)";
        nodeEl.style.transform = "scale(1.1)";
      }
      await this.delay(300);

      if (curr === endId) break;

      const currIdx = this.nodes.findIndex((n) => n.id === curr);

      for (let nIdx = 0; nIdx < this.matrix[currIdx].length; nIdx++) {
        const weight = Number(this.matrix[currIdx][nIdx]) || 0;
        if (weight > 0) {
          const neighbor = this.nodes[nIdx].id;

          const minIdx = Math.min(currIdx, nIdx);
          const maxIdx = Math.max(currIdx, nIdx);
          const edgeEl = document.getElementById(`edge-${minIdx}-${maxIdx}`);
          if (edgeEl) {
            edgeEl.setAttribute("stroke", "#64748b");
            edgeEl.setAttribute("stroke-width", "5");
            await this.delay(200);
          }

          if (unvisited.includes(neighbor)) {
            const altPath = distances[curr] + weight;
            log.innerHTML += `<br><i>- Cek: ${curr} ➔ ${neighbor} (T.Jarak: ${altPath})</i>`;
            log.scrollTop = log.scrollHeight;

            if (altPath < distances[neighbor]) {
              distances[neighbor] = altPath;
              prev[neighbor] = curr;
            }
          }
          if (edgeEl) {
            edgeEl.setAttribute("stroke", "var(--border-color)");
            edgeEl.setAttribute("stroke-width", "3");
          }
        }
      }
      if (nodeEl) {
        nodeEl.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
        nodeEl.style.transform = "scale(1)";
      }
    }

    const path = [];
    let u = endId;
    let loopSafe = 0;
    while (u !== null && loopSafe < 100) {
      path.unshift(u);
      u = prev[u];
      loopSafe++;
    }

    if (distances[endId] === Infinity || path[0] !== startId) {
      log.innerHTML += `<br><br><span style="color:#ef4444;">GAGAL: Tidak ada jalan fisik menuju ${endId}!</span>`;
      this.isAnimating = false;
      return;
    }

    log.innerHTML += `<br><br><span style="color:var(--accent-amber);">==== HASIL FINAL ====</span><br>Jarak Total Terpendek: <b style="font-size:14px;">${distances[endId]}</b><br>Menyorot rute pemenang...`;
    log.scrollTop = log.scrollHeight;

    for (let i = 0; i < path.length; i++) {
      if (this.animId !== currentRun) return;
      const nodeId = path[i];
      const el = document.getElementById(`node-${nodeId}`);
      if (el) {
        el.style.background = "var(--accent-amber)";
        el.style.color = "#fff";
        el.style.borderColor = "var(--accent-amber)";
        el.style.transform = "scale(1.2)";
      }

      if (i > 0) {
        const prevNodeId = path[i - 1];
        const idx1 = this.nodes.findIndex((n) => n.id === prevNodeId);
        const idx2 = this.nodes.findIndex((n) => n.id === nodeId);
        const trueCost = this.matrix[idx1][idx2];

        const edgeEl = document.getElementById(
          `edge-${Math.min(idx1, idx2)}-${Math.max(idx1, idx2)}`,
        );
        if (edgeEl) {
          edgeEl.setAttribute("stroke", "var(--accent-amber)");
          edgeEl.setAttribute("stroke-width", "7");
        }

        log.innerHTML += `<br>★ <b>${prevNodeId} ➔ ${nodeId}</b> (+${trueCost})`;
        log.scrollTop = log.scrollHeight;
      }
      await this.delay(600);
    }
    log.innerHTML += `<br><br><b>✔ Kalkulasi Selesai.</b>`;
    log.scrollTop = log.scrollHeight;
    this.isAnimating = false;
  },

  async runBFS(startId) {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.animId++;
    const currentRun = this.animId;
    this.resetAllColors();

    const log = document.getElementById("algo-log");
    log.innerHTML = `<span style="color:var(--secondary-mint);">[BFS - RADAR SEARCH]</span><br>Menyebar dari: <b>${startId}</b>`;

    const visited = new Set();
    const queue = [startId];
    visited.add(startId);

    while (queue.length > 0) {
      if (this.animId !== currentRun) return;
      const curr = queue.shift();
      log.innerHTML += `<br><br>➔ Menyapu Titik: <b style="color:var(--secondary-mint);">${curr}</b>`;
      log.scrollTop = log.scrollHeight;

      const nodeEl = document.getElementById(`node-${curr}`);
      if (nodeEl) {
        nodeEl.style.background = "var(--secondary-mint)";
        nodeEl.style.color = "#fff";
        nodeEl.style.borderColor = "var(--secondary-mint)";
        nodeEl.style.transform = "scale(1.15)";
      }
      await this.delay(600);

      const idx = this.nodes.findIndex((n) => n.id === curr);
      let neighborsFound = [];

      this.matrix[idx].forEach((weight, nIdx) => {
        if (weight > 0) {
          const neighbor = this.nodes[nIdx].id;
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push(neighbor);
            neighborsFound.push(neighbor);
            const edgeEl = document.getElementById(
              `edge-${Math.min(idx, nIdx)}-${Math.max(idx, nIdx)}`,
            );
            if (edgeEl) {
              edgeEl.setAttribute("stroke", "var(--secondary-mint)");
              edgeEl.setAttribute("stroke-width", "5");
            }
          }
        }
      });
      if (neighborsFound.length > 0)
        log.innerHTML += `<br>&nbsp;&nbsp;Area ditemukan: ${neighborsFound.join(", ")}`;
      log.scrollTop = log.scrollHeight;
    }
    log.innerHTML += `<br><br><b style="color:var(--secondary-mint);">✔ BFS SELESAI. Seluruh peta tersapu.</b>`;
    log.scrollTop = log.scrollHeight;
    this.isAnimating = false;
  },

  async runDFS(startId) {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.animId++;
    const currentRun = this.animId;
    this.resetAllColors();

    const log = document.getElementById("algo-log");
    log.innerHTML = `<span style="color:var(--primary-indigo);">[DFS - DEEP SEARCH]</span>`;
    const visited = new Set();

    const traverse = async (curr) => {
      if (this.animId !== currentRun) return;
      visited.add(curr);
      log.innerHTML += `<br>➔ Menyelam ke: <b style="color:var(--primary-indigo);">${curr}</b>`;
      log.scrollTop = log.scrollHeight;

      const nodeEl = document.getElementById(`node-${curr}`);
      if (nodeEl) {
        nodeEl.style.background = "var(--primary-indigo)";
        nodeEl.style.color = "#fff";
        nodeEl.style.transform = "scale(1.15)";
      }
      await this.delay(600);

      const idx = this.nodes.findIndex((n) => n.id === curr);
      for (let nIdx = 0; nIdx < this.matrix[idx].length; nIdx++) {
        if (this.matrix[idx][nIdx] > 0) {
          const neighbor = this.nodes[nIdx].id;
          if (!visited.has(neighbor)) {
            const edgeEl = document.getElementById(
              `edge-${Math.min(idx, nIdx)}-${Math.max(idx, nIdx)}`,
            );
            if (edgeEl) {
              edgeEl.setAttribute("stroke", "var(--primary-indigo)");
              edgeEl.setAttribute("stroke-width", "5");
            }
            await traverse(neighbor);
            if (this.animId !== currentRun) return;
          }
        }
      }
      log.innerHTML += `<br><span style="color:#64748b;">&lt; Buntu di ${curr}, Mundur perlahan... &gt;</span>`;
      log.scrollTop = log.scrollHeight;
    };

    await traverse(startId);
    if (this.animId === currentRun) {
      log.innerHTML += `<br><br><b style="color:var(--primary-indigo);">✔ DFS SELESAI. Ujung terdalam tercapai.</b>`;
      log.scrollTop = log.scrollHeight;
      this.isAnimating = false;
    }
  },
};
