// ==========================================================================
// 1. CONFIG
// ==========================================================================
const CONFIG = {
  mapel: "MATEMATIKA",
  kelas: "XI",
  fase: "F",
  topik: "MATRIKS",
  tp: "Murid dapat menjelaskan Kemampuan Awal tentang MATRIKS (Pengertian, Baris, Kolom, Letak Elemen-Elemen Matriks, aij)",
  pengembang: "AGUS PURNAMA",
  sekolah: "SMA NEGERI 1 KLATEN",
  nuansa: "Merah, Hijau, Biru, Violet"
};

// ==========================================================================
// 2. MATERI (4 Sub-materi & Kuis Pemahaman)
// ==========================================================================
const MATERI = [
  {
    id: "pengertian_matriks",
    judul: "1. Pengertian Matriks",
    deskripsi: "Memahami konsep dasar matriks sebagai penyederhanaan data tabel dalam matematika.",
    konten: `
      <p>Dalam kehidupan sehari-hari, kita sering menjumpai informasi yang disajikan dalam bentuk daftar atau tabel (misalnya tabel nilai, jadwal pelajaran, atau daftar harga barang).</p>
      <p>Dalam matematika, susunan data berbentuk tabel tersebut dapat disederhanakan menjadi sebuah konsep bernama <b>Matriks</b>.</p>
      <div class="definisi-box">
        <b>Matriks</b> adalah susunan bilangan, simbol, atau ekspresi berbentuk persegi atau persegi panjang yang diatur dalam baris dan kolom, serta diletakkan di dalam tanda kurung biasa $(...)$ atau kurung siku $[...]$.
      </div>
      <p>Matriks biasanya dinyatakan dengan huruf kapital seperti $A$, $B$, $C$, dan seterusnya. Sedangkan bilangan-bilangan di dalamnya disebut <b>elemen</b> atau <b>anggota</b> matriks.</p>
      <p><i>Contoh:</i></p>
      <div class="rumus-box">
        $$A = \\begin{pmatrix} 2 & 5 & -1 \\\\ 4 & 0 & 7 \\end{pmatrix}$$
      </div>
      <p>Matriks $A$ di atas adalah susunan bilangan yang rapi dan terstruktur dalam bentuk persegi panjang.</p>
    `
  },
  {
    id: "baris_dan_kolom",
    judul: "2. Baris dan Kolom Matriks",
    deskripsi: "Mengenal arah orientasi elemen matriks secara horizontal (baris) dan vertikal (kolom).",
    konten: `
      <p>Sebuah matriks selalu dibentuk oleh baris dan kolom. Pemahaman arah keduanya sangatlah krusial:</p>
      <ul>
        <li><b>Baris:</b> Susunan elemen-elemen yang ditulis secara <b>mendatar (horizontal)</b> dari kiri ke kanan.</li>
        <li><b>Kolom:</b> Susunan elemen-elemen yang ditulis secara <b>tegak (vertikal)</b> dari atas ke bawah.</li>
      </ul>
      <p>Perhatikan matriks $B$ berikut ini:</p>
      <div class="rumus-box">
        $$B = \\begin{pmatrix} \\color{red}{1} & \\color{red}{3} \\\\ \\color{blue}{4} & \\color{blue}{9} \\\\ \\color{green}{7} & \\color{green}{0} \\end{pmatrix}$$
      </div>
      <p>Pada matriks $B$:</p>
      <ul>
        <li><b>Baris ke-1</b> adalah $(\\color{red}{1 \\quad 3})$</li>
        <li><b>Baris ke-2</b> adalah $(\\color{blue}{4 \\quad 9})$</li>
        <li><b>Baris ke-3</b> adalah $(\\color{green}{7 \\quad 0})$</li>
        <li><b>Kolom ke-1</b> (tegak pertama) adalah $\\begin{pmatrix} 1 \\\\ 4 \\\\ 7 \\end{pmatrix}$</li>
        <li><b>Kolom ke-2</b> (tegak kedua) adalah $\\begin{pmatrix} 3 \\\\ 9 \\\\ 0 \\end{pmatrix}$</li>
      </ul>
      <p>Banyaknya baris dan kolom pada matriks akan menentukan ukuran matriks tersebut, yang disebut dengan <b>Ordo Matriks</b>.</p>
    `
  },
  {
    id: "letak_elemen",
    judul: "3. Letak Elemen-Elemen Matriks",
    deskripsi: "Menentukan letak koordinat posisi elemen di dalam suatu susunan matriks.",
    konten: `
      <p>Setiap bilangan atau elemen di dalam matriks menempati posisi koordinat yang unik dan spesifik.</p>
      <p>Posisi ini ditentukan oleh pertemuan antara nomor baris tertentu dengan nomor kolom tertentu.</p>
      <p>Mari kita amati matriks $C$ berikut:</p>
      <div class="rumus-box">
        $$C = \\begin{pmatrix} 8 & 12 & 3 \\\\ 5 & -2 & 9 \\end{pmatrix}$$
      </div>
      <p>Kita dapat mengidentifikasi letak tiap elemennya sebagai berikut:</p>
      <ul>
        <li>Elemen pada <b>baris ke-1, kolom ke-2</b> adalah $12$.</li>
        <li>Elemen pada <b>baris ke-2, kolom ke-1</b> adalah $5$.</li>
        <li>Elemen pada <b>baris ke-2, kolom ke-3</b> adalah $9$.</li>
        <li>Elemen pada <b>baris ke-1, kolom ke-3</b> adalah $3$.</li>
      </ul>
      <p>Dengan cara membaca letak baris terlebih dahulu diikuti kolom, kita dapat menentukan posisi elemen dengan tepat tanpa tertukar.</p>
    `
  },
  {
    id: "notasi_aij",
    judul: "4. Notasi Elemen $a_{ij}$",
    deskripsi: "Mempelajari simbol matematis $a_{ij}$ untuk mewakili elemen pada baris ke-i dan kolom ke-j.",
    konten: `
      <p>Untuk mempermudah penulisan posisi elemen dalam matematika, kita menggunakan notasi indeks ganda kecil:</p>
      <div class="rumus-box">
        $$a_{ij}$$
      </div>
      <p>Di mana:</p>
      <ul>
        <li><b>$a$</b> melambangkan nama elemen (menggunakan huruf kecil sesuai nama matriks kapitalnya).</li>
        <li><b>$i$</b> menyatakan indeks <b>baris</b> (posisi horizontal).</li>
        <li><b>$j$</b> menyatakan indeks <b>kolom</b> (posisi vertikal).</li>
      </ul>
      <p>Misalkan kita memiliki matriks $A$ berukuran $2 \\times 2$:</p>
      <div class="rumus-box">
        $$A = \\begin{pmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{pmatrix} = \\begin{pmatrix} 5 & -3 \\\\ 10 & 8 \\end{pmatrix}$$
      </div>
      <p>Dari kesamaan letak tersebut, kita peroleh nilai-nilai elemen berikut:</p>
      <ul>
        <li>$a_{11} = 5$ (elemen pada baris 1, kolom 1)</li>
        <li>$a_{12} = -3$ (elemen pada baris 1, kolom 2)</li>
        <li>$a_{21} = 10$ (elemen pada baris 2, kolom 1)</li>
        <li>$a_{22} = 8$ (elemen pada baris 2, kolom 2)</li>
      </ul>
    `
  }
];

// ==========================================================================
// 3. dataBermain (10 Game Interaktif / Tebak Cepat)
// ==========================================================================
const dataBermain = [
  {
    id: 1,
    pertanyaan: "Pada matriks $A = \\begin{pmatrix} 5 & 12 \\\\ -3 & 8 \\end{pmatrix}$, yang manakah elemen-elemen pada Baris ke-2?",
    opsi: ["-3 dan 8", "5 dan 12", "5 dan -3", "12 dan 8"],
    jawaban: "-3 dan 8",
    clue: "Ingat, baris dibaca secara mendatar (horizontal) dari kiri ke kanan."
  },
  {
    id: 2,
    pertanyaan: "Pada matriks $B = \\begin{pmatrix} 7 & 1 & 9 \\\\ 4 & 0 & 3 \\end{pmatrix}$, berapakah jumlah kolom pada matriks tersebut?",
    opsi: ["3 kolom", "2 kolom", "6 kolom", "4 kolom"],
    jawaban: "3 kolom",
    clue: "Kolom adalah susunan tegak (vertikal). Hitung jumlah tiangnya!"
  },
  {
    id: 3,
    pertanyaan: "Diketahui matriks $C = \\begin{pmatrix} 2 & 8 \\\\ -1 & 5 \\\\ 6 & 0 \\end{pmatrix}$. Berapakah jumlah baris pada matriks $C$?",
    opsi: ["3 baris", "2 baris", "6 baris", "4 baris"],
    jawaban: "3 baris",
    clue: "Baris adalah susunan mendatar (horizontal). Hitung jumlah baris dari atas ke bawah!"
  },
  {
    id: 4,
    pertanyaan: "Pada matriks $D = \\begin{pmatrix} 15 & -2 \\\\ 7 & 10 \\end{pmatrix}$, berapakah nilai elemen $d_{21}$?",
    opsi: ["7", "15", "-2", "10"],
    jawaban: "7",
    clue: "$d_{21}$ artinya elemen pada baris ke-2 dan kolom ke-1."
  },
  {
    id: 5,
    pertanyaan: "Pada matriks $E = \\begin{pmatrix} 3 & 6 & 9 \\\\ 12 & 15 & 18 \\end{pmatrix}$, berapakah nilai dari elemen $e_{13}$?",
    opsi: ["9", "3", "12", "18"],
    jawaban: "9",
    clue: "$e_{13}$ merujuk pada elemen baris ke-1 dan kolom ke-3."
  },
  {
    id: 6,
    pertanyaan: "Manakah bentuk matriks yang memiliki elemen Baris 1: (4, 1) dan Baris 2: (3, 7)?",
    opsi: [
      "$\\begin{pmatrix} 4 & 1 \\\\ 3 & 7 \\end{pmatrix}$", 
      "$\\begin{pmatrix} 4 & 3 \\\\ 1 & 7 \\end{pmatrix}$", 
      "$\\begin{pmatrix} 3 & 7 \\\\ 4 & 1 \\end{pmatrix}$", 
      "$\\begin{pmatrix} 1 & 7 \\\\ 4 & 3 \\end{pmatrix}$"
    ],
    jawaban: "$\\begin{pmatrix} 4 & 1 \\\\ 3 & 7 \\end{pmatrix}$",
    clue: "Baris pertama ditulis mendatar di atas, baris kedua di bawahnya."
  },
  {
    id: 7,
    pertanyaan: "Pada matriks $F = \\begin{pmatrix} 10 & 20 & 30 \\\\ 40 & 50 & 60 \\\\ 70 & 80 & 90 \\end{pmatrix}$, elemen-elemen pada Kolom ke-2 adalah...",
    opsi: ["20, 50, 80", "10, 40, 70", "30, 60, 90", "40, 50, 60"],
    jawaban: "20, 50, 80",
    clue: "Kolom dibaca secara vertikal (tegak) dari atas ke bawah."
  },
  {
    id: 8,
    pertanyaan: "Jika indeks $a_{ij}$ digunakan untuk menyatakan elemen matriks $A$, maka indeks $j$ menyatakan posisi...",
    opsi: ["Kolom", "Baris", "Diagonal", "Ordo"],
    jawaban: "Kolom",
    clue: "Urutan indeks pada matriks selalu $i$ (baris) diikuti $j$ (kolom)."
  },
  {
    id: 9,
    pertanyaan: "Pada matriks $G = \\begin{pmatrix} 8 & 15 \\\\ -5 & 12 \\end{pmatrix}$, di manakah posisi letak elemen angka -5?",
    opsi: ["Baris 2, Kolom 1", "Baris 1, Kolom 2", "Baris 2, Kolom 2", "Baris 1, Kolom 1"],
    jawaban: "Baris 2, Kolom 1",
    clue: "Angka -5 terletak pada baris bawah (kedua) dan kolom kiri (pertama)."
  },
  {
    id: 10,
    pertanyaan: "Berapakah jumlah total elemen pada matriks yang memiliki susunan 3 baris dan 4 kolom?",
    opsi: ["12", "7", "10", "16"],
    jawaban: "12",
    clue: "Jumlah elemen dapat dicari dengan mengalikan banyaknya baris dengan banyaknya kolom."
  }
];

// ==========================================================================
// 4. dtLatih (10 Soal Evaluasi)
// ==========================================================================
const dtLatih = [
  {
    no: 1,
    soal: "Susunan bilangan, simbol, atau ekspresi berbentuk persegi panjang yang diatur dalam baris dan kolom disebut dengan...",
    a: "Vektor",
    b: "Determinan",
    c: "Matriks",
    d: "Relasi",
    e: "Fungsi",
    kunci: "c",
    pembahasan: "Sesuai definisi dasar, susunan bilangan berbentuk persegi panjang yang diatur dalam baris dan kolom disebut Matriks."
  },
  {
    no: 2,
    soal: "Diberikan matriks $P = \\begin{pmatrix} 1 & -3 & 5 \\\\ 2 & 4 & -6 \\\\ 7 & 0 & 8 \\end{pmatrix}$. Manakah susunan bilangan yang merupakan elemen-elemen Kolom ke-3?",
    a: "$1, -3, 5$",
    b: "$2, 4, -6$",
    c: "$5, -6, 8$",
    d: "$1, 2, 7$",
    e: "$-3, 4, 0$",
    kunci: "c",
    pembahasan: "Kolom ke-3 adalah elemen yang disusun secara vertikal pada urutan ketiga dari kiri, yaitu $5, -6,$ dan $8$."
  },
  {
    no: 3,
    soal: "Berdasarkan matriks $Q = \\begin{pmatrix} 3 & 4 & 5 \\\\ 6 & 7 & 8 \\end{pmatrix}$, elemen-elemen yang membentuk Baris ke-2 adalah...",
    a: "$3, 4, 5$",
    b: "$6, 7, 8$",
    c: "$3, 6$",
    d: "$4, 7$",
    e: "$5, 8$",
    kunci: "b",
    pembahasan: "Baris ke-2 adalah susunan horizontal pada baris kedua dari atas, yaitu $6, 7,$ dan $8$."
  },
  {
    no: 4,
    soal: "Diketahui matriks $M = \\begin{pmatrix} 8 & -1 \\\\ 5 & 2 \\\\ -3 & 6 \\end{pmatrix}$. Nilai elemen pada Baris ke-3 Kolom ke-2 adalah...",
    a: "$-3$",
    b: "$5$",
    c: "$2$",
    d: "$6$",
    e: "$-1$",
    kunci: "d",
    pembahasan: "Baris ke-3 adalah $(-3 \\quad 6)$. Kolom ke-2 adalah kolom kanan. Elemen yang terletak di pertemuan baris ke-3 dan kolom ke-2 adalah $6$."
  },
  {
    no: 5,
    soal: "Pada matriks $A = \\begin{pmatrix} 2 & 4 & 6 & 8 \\\\ 10 & 12 & 14 & 16 \\\\ 18 & 20 & 22 & 24 \\end{pmatrix}$, berapakah nilai dari elemen $a_{23}$?",
    a: "$4$",
    b: "$12$",
    c: "$14$",
    d: "$20$",
    e: "$22$",
    kunci: "c",
    pembahasan: "Notasi $a_{23}$ menyatakan elemen pada baris ke-2 dan kolom ke-3. Pada baris ke-2 $(10, 12, 14, 16)$, angka urutan ketiga (kolom 3) adalah $14$."
  },
  {
    no: 6,
    soal: "Jika diketahui matriks $B = \\begin{pmatrix} 5 & 10 & 15 \\\\ 20 & 25 & 30 \\end{pmatrix}$, tentukan nilai dari hasil penjumlahan $b_{12} + b_{21}$!",
    a: "$25$",
    b: "$30$",
    c: "$35$",
    d: "$40$",
    e: "$45$",
    kunci: "b",
    pembahasan: "$b_{12}$ (baris 1, kolom 2) = $10$. $b_{21}$ (baris 2, kolom 1) = $20$. Hasil dari $b_{12} + b_{21} = 10 + 20 = 30$."
  },
  {
    no: 7,
    soal: "Diberikan matriks $C = \\begin{pmatrix} x & 3 \\\\ -2 & y \\end{pmatrix}$. Jika nilai elemen $c_{11} = 5$ dan elemen $c_{22} = -4$, berapakah nilai dari $x + y$?",
    a: "$1$",
    b: "$9$",
    c: "$-1$",
    d: "$-9$",
    e: "$5$",
    kunci: "a",
    pembahasan: "$c_{11} = x = 5$ dan $c_{22} = y = -4$. Maka nilai dari $x + y = 5 + (-4) = 1$."
  },
  {
    no: 8,
    soal: "Suatu matriks memiliki elemen-elemen penyusun $a_{ij}$ yang memenuhi aturan rumus $a_{ij} = 2i + j$. Berapakah nilai dari elemen $a_{32}$?",
    a: "$5$",
    b: "$6$",
    c: "$7$",
    d: "$8$",
    e: "$9$",
    kunci: "d",
    pembahasan: "Substitusikan nilai baris $i = 3$ dan kolom $j = 2$ ke dalam rumus: $a_{32} = 2(3) + 2 = 6 + 2 = 8$."
  },
  {
    no: 9,
    soal: "Manakah pernyataan di bawah ini yang paling tepat mengenai posisi letak elemen angka $0$ pada matriks $D = \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\end{pmatrix}$?",
    a: "Terletak pada baris ke-1, kolom ke-1",
    b: "Terletak pada baris ke-2, kolom ke-1",
    c: "Terletak pada baris ke-1, kolom ke-2",
    d: "Terletak pada baris ke-2, kolom ke-2",
    e: "Terletak pada baris ke-3, kolom ke-1",
    kunci: "b",
    pembahasan: "Angka $0$ terletak pada susunan horizontal baris ke-2 dan susunan vertikal kolom pertama (ke-1)."
  },
  {
    no: 10,
    soal: "Berapakah banyaknya kolom pada matriks kolom tunggal berikut: $K = \\begin{pmatrix} 5 \\\\ 10 \\\\ 15 \\\\ 20 \\end{pmatrix}$?",
    a: "$1$",
    b: "$2$",
    c: "$3$",
    d: "$4$",
    e: "$0$",
    kunci: "a",
    pembahasan: "Matriks $K$ hanya memiliki satu susunan tegak lurus ke bawah, sehingga jumlah kolomnya adalah 1 (sedangkan jumlah barisnya adalah 4)."
  }
];