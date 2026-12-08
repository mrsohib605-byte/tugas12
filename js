<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Flowchart Aplikasi Daftar Tugas: Dari Variabel hingga Event</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    /* Utilitarian · Teknik Pemrograman · answer-first hero · alur utama -> detail if/else & array -> pemetaan 7 materi -> implementasi ringkas · Plus Jakarta Sans + JetBrains Mono · Crisp White #FFFFFF + Cobalt #1E40AF · radius 0 · tanpa kartu · 2 diagram alir SVG */
    :root {
      --paper: #ffffff;
      --ink: #0f172a;
      --ink2: #334155;
      --mute: #475569;
      --hair: #e2e8f0;
      --accent: #2563eb;
      --accent-text: #1e40af;
      --accent-soft: #eff6ff;
      --node-bg: #f1f5f9;
      --node-store: #e2e8f0;
      --sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      --mono: 'JetBrains Mono', ui-monospace, monospace;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      background: var(--paper);
      color: var(--ink);
      font-family: var(--sans);
      font-size: 16px;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }

    body {
      margin: 0;
      padding: 68px clamp(24px, 10.4vw, 112px) 92px;
      background: var(--paper);
      color: var(--ink);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 0 24px;
    }

    .col-full {
      grid-column: 1 / -1;
    }

    .col-main {
      grid-column: 1 / 10;
    }

    .col-left {
      grid-column: 1 / 5;
    }

    .col-right {
      grid-column: 5 / 13;
    }

    .measure {
      max-width: 68ch;
    }

    header {
      padding-bottom: 40px;
      border-bottom: 1px solid var(--hair);
    }

    h1 {
      margin: 0 0 18px;
      font-size: clamp(36px, 4.4vw, 52px);
      font-weight: 700;
      line-height: 1.12;
      letter-spacing: -0.025em;
      color: var(--ink);
      text-wrap: balance;
    }

    .deck {
      margin: 0;
      font-size: 18px;
      line-height: 1.55;
      color: var(--ink2);
      max-width: 64ch;
    }

    .hero-strip {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid var(--hair);
    }

    .hero-item-num {
      font-family: var(--mono);
      font-size: 28px;
      font-weight: 500;
      color: var(--accent-text);
      line-height: 1.2;
    }

    .hero-item-label {
      margin-top: 4px;
      font-size: 14px;
      color: var(--mute);
    }

    .sec {
      margin-top: 64px;
      padding-top: 40px;
      border-top: 1px solid var(--hair);
    }

    .sec-first {
      margin-top: 56px;
    }

    h2 {
      margin: 0 0 16px;
      font-size: clamp(24px, 2.6vw, 32px);
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.02em;
      color: var(--ink);
      text-wrap: balance;
    }

    p {
      margin: 0 0 16px;
      color: var(--ink2);
    }

    p strong {
      color: var(--ink);
      font-weight: 600;
    }

    code {
      font-family: var(--mono);
      font-size: 0.875em;
      color: var(--accent-text);
    }

    figure {
      margin: 28px 0 0;
    }

    .fig-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--ink);
      margin: 0 0 12px;
    }

    figcaption {
      margin-top: 10px;
      font-size: 13px;
      color: var(--mute);
    }

    svg {
      display: block;
      width: 100%;
      height: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
      font-size: 15px;
    }

    th {
      text-align: left;
      font-family: var(--mono);
      font-size: 12px;
      font-weight: 500;
      color: var(--mute);
      padding: 12px 16px 12px 0;
      border-bottom: 1.5px solid var(--ink);
    }

    td {
      padding: 14px 16px 14px 0;
      vertical-align: top;
      border-bottom: 1px solid var(--hair);
      color: var(--ink2);
    }

    td:first-child {
      font-weight: 600;
      color: var(--ink);
      white-space: nowrap;
    }

    td.code-cell {
      font-family: var(--mono);
      font-size: 13px;
      color: var(--accent-text);
    }

    .pull-quote {
      margin: 0;
      padding-left: 20px;
      border-left: 3px solid var(--accent);
      font-size: 20px;
      line-height: 1.45;
      color: var(--ink);
      font-weight: 500;
    }

    pre {
      margin: 20px 0 0;
      padding: 0 0 0 20px;
      border-left: 2px solid var(--hair);
      overflow-x: auto;
      font-family: var(--mono);
      font-size: 13px;
      line-height: 1.65;
      color: var(--ink);
    }

    pre .cm {
      color: var(--mute);
      font-style: italic;
    }

    pre .kw {
      color: var(--accent-text);
      font-weight: 500;
    }

    @media (max-width: 860px) {
      .col-main, .col-left, .col-right {
        grid-column: 1 / -1;
      }
      .col-right {
        margin-top: 20px;
      }
      .hero-strip {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }
  </style>
</head>
<body>
  <div class="grid">
    <header class="col-full">
      <h1>Aplikasi daftar tugas berputar di satu siklus: array diubah, DOM digambar ulang</h1>
      <p class="deck">
        Untuk membangun aplikasi daftar tugas yang bisa menambah, menandai, dan menghapus item, seluruh tujuh materi dasar JavaScript bekerja sebagai satu alur tertutup. Data disimpan di dalam array, ditampilkan ke layar lewat perulangan dan DOM, lalu diubah oleh fungsi saat event terjadi.
      </p>
      <div class="hero-strip">
        <div>
          <div class="hero-item-num">7 materi</div>
          <div class="hero-item-label">Variabel, array, DOM, perulangan, event, fungsi, dan if/else</div>
        </div>
        <div>
          <div class="hero-item-num">3 aksi inti</div>
          <div class="hero-item-label">Tambah item baru, balik status selesai, dan hapus dari indeks</div>
        </div>
        <div>
          <div class="hero-item-num">1 sumber data</div>
          <div class="hero-item-label">Array menjadi patokan tunggal sebelum DOM diperbarui</div>
        </div>
      </div>
    </header>

    <section class="col-full sec-first">
      <div class="col-main measure">
        <h2>Alur utama menjaga layar selalu sinkron dengan data</h2>
        <p>
          Program dimulai dengan mendeklarasikan <strong>variabel</strong> untuk menyimpan referensi elemen HTML (<strong>DOM</strong>) dan sebuah <strong>array</strong> kosong bernama <code>daftarTugas</code>. Sebelum menerima interaksi apa pun, fungsi <code>renderTugas()</code> berjalan sekali menggunakan <strong>perulangan</strong> agar tampilan awal sesuai dengan isi array.
        </p>
        <p>
          Setelah tampilan siap, aplikasi masuk ke mode siaga menunggu <strong>event</strong> dari pengguna seperti klik tombol atau perubahan kotak centang. Setiap kali event terjadi, program memanggil <strong>fungsi</strong> yang sesuai, memperbarui array, lalu kembali menjalankan <code>renderTugas()</code> agar tampilan layar otomatis ikut berubah.
        </p>
      </div>

      <figure class="col-full">
        <div class="fig-title">Siklus aplikasi daftar tugas berjalan melingkar dari render ke event hingga kembali ke render</div>
        <svg viewBox="0 0 680 256" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flowchart alur utama aplikasi daftar tugas">
          <defs>
            <marker id="caret-1" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto">
              <path d="M 3 1.2 L 7.5 5 L 3 8.8" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
            </marker>
          </defs>

          <!-- Mulai -->
          <rect x="20" y="28" width="92" height="56" rx="28" fill="#e2e8f0" stroke="#475569" stroke-width="1"/>
          <text x="66" y="56" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#0f172a">Mulai</text>

          <line x1="120" y1="56" x2="156" y2="56" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-1)"/>

          <!-- Inisialisasi -->
          <rect x="164" y="20" width="204" height="72" rx="36" fill="#f1f5f9"/>
          <text x="266" y="45" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Inisialisasi</text>
          <text x="266" y="67" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#1e40af">Variabel, Array, DOM</text>

          <line x1="376" y1="56" x2="416" y2="56" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-1)"/>

          <!-- renderTugas() -->
          <rect x="424" y="20" width="216" height="72" rx="36" fill="#f1f5f9"/>
          <text x="532" y="45" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">renderTugas()</text>
          <text x="532" y="67" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#1e40af">Perulangan + DOM</text>

          <!-- Turun ke Tunggu Event -->
          <line x1="532" y1="100" x2="532" y2="148" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-1)"/>

          <!-- Tunggu Event -->
          <rect x="432" y="156" width="200" height="72" rx="36" fill="#f1f5f9"/>
          <text x="532" y="181" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Tunggu Event</text>
          <text x="532" y="203" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#1e40af">click / change</text>

          <!-- Kiri ke Panggil Fungsi -->
          <line x1="424" y1="192" x2="376" y2="192" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-1)"/>

          <!-- Panggil Fungsi (Focal) -->
          <rect x="164" y="156" width="204" height="72" rx="36" fill="#eff6ff" stroke="#2563eb" stroke-width="1.35"/>
          <text x="266" y="181" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Panggil Fungsi</text>
          <text x="266" y="203" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="13" fill="#1e40af">Tambah, Tandai, Hapus</text>

          <!-- Loop kembali ke renderTugas() -->
          <path d="M 266 148 L 266 140 Q 266 124 282 124 L 444 124 Q 460 124 460 108 L 460 100" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-1)"/>
        </svg>
        <figcaption>Diagram 1 — Alur siklus hidup aplikasi dari tahap inisialisasi hingga loop pembaruan antarmuka.</figcaption>
      </figure>
    </section>

    <section class="col-full sec">
      <div class="col-main measure">
        <h2>Percabangan if/else memisahkan logika tambah, tandai, dan hapus</h2>
        <p>
          Bagian <strong>Panggil Fungsi</strong> memeriksa jenis aksi yang dipicu oleh pengguna. Pada cabang <strong>Tambah</strong>, kondisi <code>if/else</code> memastikan input tidak kosong sebelum memanggil <code>array.push()</code>. Pada cabang <strong>Tandai</strong>, fungsi membalik nilai boolean <code>selesai</code> pada indeks yang dipilih, lalu <code>renderTugas()</code> memakai <code>if/else</code> untuk mencoret teks tugas tersebut.
        </p>
        <p>
          Sementara itu, cabang <strong>Hapus</strong> memanggil <code>array.splice(i, 1)</code> untuk membuang tepat satu elemen berdasarkan posisinya. Ketiga cabang tersebut bermuara pada titik yang sama, yaitu merender ulang daftar ke dalam elemen DOM.
        </p>
      </div>

      <figure class="col-full">
        <div class="fig-title">Setiap cabang aksi mengubah array dengan cara berbeda sebelum bermuara pada render ulang</div>
        <svg viewBox="0 0 680 356" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flowchart detail percabangan fungsi tambah, tandai, dan hapus">
          <defs>
            <marker id="caret-2" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto">
              <path d="M 3 1.2 L 7.5 5 L 3 8.8" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
            </marker>
          </defs>

          <!-- Diamond 1: Cek Event (Focal) -->
          <path d="M 86.1 150.0 Q 100 142 113.9 150.0 L 166.1 180.0 Q 180 188 166.1 196.0 L 113.9 226.0 Q 100 234 86.1 226.0 L 33.9 196.0 Q 20 188 33.9 180.0 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.35"/>
          <text x="100" y="177" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Cek Event</text>
          <text x="100" y="199" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#1e40af">if / else</text>

          <!-- Cabang Tambah -->
          <path d="M 100 134 L 100 80 Q 100 64 116 64 L 154 64" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4"/>
          <rect x="162" y="53" width="66" height="22" rx="11" fill="#f1f5f9"/>
          <text x="195" y="64" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#0f172a">Tambah</text>
          <line x1="236" y1="64" x2="250" y2="64" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-2)"/>

          <!-- Diamond 2: Teks != ""? -->
          <path d="M 325.9 27.6 Q 340 20 354.1 27.6 L 407.9 56.4 Q 422 64 407.9 71.6 L 354.1 100.4 Q 340 108 325.9 100.4 L 272.1 71.6 Q 258 64 272.1 56.4 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1"/>
          <text x="340" y="53" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Teks != ""?</text>
          <text x="340" y="75" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#334155">if / else</text>

          <line x1="430" y1="64" x2="434" y2="64" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4"/>
          <rect x="440" y="53" width="32" height="22" rx="11" fill="#f1f5f9"/>
          <text x="456" y="64" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#0f172a">Ya</text>
          <line x1="478" y1="64" x2="492" y2="64" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-2)"/>

          <rect x="500" y="28" width="160" height="72" rx="36" fill="#f1f5f9"/>
          <text x="580" y="53" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Tambah Item</text>
          <text x="580" y="75" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#1e40af">array.push()</text>

          <!-- Cabang Tandai -->
          <line x1="188" y1="188" x2="196" y2="188" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4"/>
          <rect x="204" y="177" width="66" height="22" rx="11" fill="#f1f5f9"/>
          <text x="237" y="188" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#0f172a">Tandai</text>
          <line x1="278" y1="188" x2="306" y2="188" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-2)"/>

          <rect x="314" y="152" width="172" height="72" rx="36" fill="#f1f5f9"/>
          <text x="400" y="177" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Balik Status</text>
          <text x="400" y="199" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#1e40af">tugas[i].selesai</text>

          <!-- Cabang Hapus -->
          <path d="M 100 242 L 100 280 Q 100 296 116 296 L 196 296" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4"/>
          <rect x="204" y="285" width="60" height="22" rx="11" fill="#f1f5f9"/>
          <text x="234" y="296" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#0f172a">Hapus</text>
          <line x1="272" y1="296" x2="306" y2="296" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-2)"/>

          <rect x="314" y="260" width="172" height="72" rx="36" fill="#f1f5f9"/>
          <text x="400" y="285" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Hapus Item</text>
          <text x="400" y="307" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace" font-size="13" font-style="italic" fill="#1e40af">array.splice(i,1)</text>

          <!-- Bermuara ke Render Ulang -->
          <line x1="580" y1="108" x2="580" y2="144" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-2)"/>
          <line x1="494" y1="188" x2="512" y2="188" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-2)"/>
          <path d="M 494 296 L 564 296 Q 580 296 580 280 L 580 232" fill="none" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="0 4" marker-end="url(#caret-2)"/>

          <rect x="520" y="152" width="140" height="72" rx="36" fill="#e2e8f0" stroke="#475569" stroke-width="1"/>
          <text x="590" y="177" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="600" fill="#0f172a">Render Ulang</text>
          <text x="590" y="199" text-anchor="middle" dominant-baseline="central" font-family="Plus Jakarta Sans, sans-serif" font-size="13" fill="#334155">Kembali ke layar</text>
        </svg>
        <figcaption>Diagram 2 — Percabangan logika di dalam blok Panggil Fungsi untuk tiga aksi utama.</figcaption>
      </figure>
    </section>

    <section class="col-full sec">
      <div class="col-left">
        <p class="pull-quote">
          Array menyimpan keadaan aplikasi; DOM hanya menampilkan ulang keadaan tersebut setiap kali sebuah fungsi selesai bekerja.
        </p>
      </div>
      <div class="col-right">
        <h2>Pemetaan ketujuh materi ke dalam kode</h2>
        <p>
          Tabel berikut merangkum peran tepat masing-masing konsep pada flowchart di atas beserta potongan sintaks JavaScript yang mewakilinya.
        </p>
        <table>
          <thead>
            <tr>
              <th>Materi</th>
              <th>Peran di Flowchart</th>
              <th>Sintaks JavaScript</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Variabel</td>
              <td>Menyimpan elemen HTML dan teks input sementara.</td>
              <td class="code-cell">const input = document.getElementById("input");</td>
            </tr>
            <tr>
              <td>Array</td>
              <td>Menampung seluruh daftar tugas berindeks.</td>
              <td class="code-cell">let daftarTugas = []; daftarTugas.push(...)</td>
            </tr>
            <tr>
              <td>DOM</td>
              <td>Membaca input, membuat elemen daftar, dan mengatur kelas CSS.</td>
              <td class="code-cell">document.createElement("li"); li.append(...)</td>
            </tr>
            <tr>
              <td>Perulangan</td>
              <td>Membaca isi array satu per satu di dalam tahap render.</td>
              <td class="code-cell">daftarTugas.forEach((tugas, i) =&gt; { ... })</td>
            </tr>
            <tr>
              <td>Event</td>
              <td>Mendeteksi klik tombol Tambah, centang, dan Hapus.</td>
              <td class="code-cell">btnTambah.addEventListener("click", tambahTugas);</td>
            </tr>
            <tr>
              <td>Fungsi</td>
              <td>Membungkus logika terpisah untuk tiap aksi dan render.</td>
              <td class="code-cell">function tambahTugas() { ... }</td>
            </tr>
            <tr>
              <td>if / else</td>
              <td>Menolak input kosong dan memberi gaya coret jika selesai.</td>
              <td class="code-cell">if (teks !== "") { ... } else { return; }</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="col-full sec">
      <div class="col-main measure">
        <h2>Implementasi utuh dari flowchart ke skrip JavaScript</h2>
        <p>
          Jika seluruh blok pada kedua flowchart diterjemahkan secara berurutan, struktur skripnya tetap ringkas dan mudah dibaca karena setiap bagian memiliki tanggung jawab yang terpisah.
        </p>
        <pre><span class="cm">// 1. VARIABEL, ARRAY &amp; DOM (Tahap Inisialisasi)</span>
<span class="kw">const</span> inputTugas = document.getElementById(<span class="str">"inputTugas"</span>);
<span class="kw">const</span> btnTambah  = document.getElementById(<span class="str">"btnTambah"</span>);
<span class="kw">const</span> daftarEl   = document.getElementById(<span class="str">"daftarTugas"</span>);
<span class="kw">let</span> daftarTugas  = [];

<span class="cm">// 2. FUNGSI RENDER + PERULANGAN + IF/ELSE + DOM</span>
<span class="kw">function</span> renderTugas() {
  daftarEl.innerHTML = <span class="str">""</span>;
  daftarTugas.forEach((tugas, i) =&gt; {
    <span class="kw">const</span> li = document.createElement(<span class="str">"li"</span>);
    <span class="kw">const</span> span = document.createElement(<span class="str">"span"</span>);
    span.textContent = tugas.teks;

    <span class="kw">if</span> (tugas.selesai) {
      span.style.textDecoration = <span class="str">"line-through"</span>;
    } <span class="kw">else</span> {
      span.style.textDecoration = <span class="str">"none"</span>;
    }

    span.addEventListener(<span class="str">"click"</span>, () =&gt; tandaiTugas(i));

    <span class="kw">const</span> btnHapus = document.createElement(<span class="str">"button"</span>);
    btnHapus.textContent = <span class="str">"Hapus"</span>;
    btnHapus.addEventListener(<span class="str">"click"</span>, () =&gt; hapusTugas(i));

    li.append(span, btnHapus);
    daftarEl.appendChild(li);
  });
}

<span class="cm">// 3. FUNGSI AKSI + IF/ELSE + ARRAY</span>
<span class="kw">function</span> tambahTugas() {
  <span class="kw">const</span> teks = inputTugas.value.trim();
  <span class="kw">if</span> (teks !== <span class="str">""</span>) {
    daftarTugas.push({ teks: teks, selesai: <span class="kw">false</span> });
    inputTugas.value = <span class="str">""</span>;
    renderTugas();
  }
}

<span class="kw">function</span> tandaiTugas(i) {
  daftarTugas[i].selesai = !daftarTugas[i].selesai;
  renderTugas();
}

<span class="kw">function</span> hapusTugas(i) {
  daftarTugas.splice(i, 1);
  renderTugas();
}

<span class="cm">// 4. EVENT LISTENER UTAMA</span>
btnTambah.addEventListener(<span class="str">"click"</span>, tambahTugas);
renderTugas();</pre>
      </div>
    </section>
  </div>
</body>
</html>
