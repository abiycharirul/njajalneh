// ================= TIMER =================
let timeLeft = 3600;
let timer = setInterval(() => {
  timeLeft--;
  let m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  let s = String(timeLeft % 60).padStart(2, '0');
  document.getElementById('timer').innerText = `${m}:${s}`;

  if (timeLeft <= 0) {
    clearInterval(timer);
    submitQuiz();
  }
}, 1000);

// ================= BANK SOAL (sementara placeholder) =================
let questions = [
  {q: "Bilangan cacah adalah ...", options:["Bilangan yang negatif","Bilangan yang dimulai dari 0","Bilangan pecahan","Bilangan desimal"], correct:"B"},
  {q:"Contoh pecahan sederhana adalah ...", options:["5/7","1/2","9/11","7/9"], correct:"B"},
  {q:"Pada garis bilangan, angka 3 terletak ... dari 0.", options:["3 langkah ke kiri","3 langkah ke kanan","1 langkah ke kanan","2 langkah ke kiri"], correct:"B"},
  {q:"Pecahan 1/4 pada garis bilangan berada di ...", options:["0,25","0,75","0,5","1"], correct:"A"},
  {q:"Titik yang menunjukkan bilangan 6 pada garis bilangan berada ...", options:["6 langkah dari 0","3 langkah dari 0","10 langkah dari 0","8 langkah dari 0"], correct:"A"},
  {q:"Urutan pecahan dari terkecil adalah ...", options:["1/2, 1/4, 3/4","1/4, 1/2, 3/4","3/4, 1/2, 1/4","1/2, 3/4, 1/4"], correct:"B"},
  {q:"Bilangan 12 dapat dibaca sebagai ...", options:["1 puluhan 2 ratusan","1 puluhan 2 satuan","12 ratusan","12 ribuan"], correct:"B"},
  {q:"1/3 pada garis bilangan bernilai ...", options:["0,3","0,33...","0,5","0,75"], correct:"B"},
  {q:"3/4 lebih besar dari 2/4 karena ...", options:["Penyebut berbeda","Pembilang lebih besar","Pembilang lebih kecil","Tidak dapat dibandingkan"], correct:"B"},
  {q:"Langkah pertama membaca garis bilangan adalah ...", options:["Menentukan jarak antar titik","Menentukan warna garis","Mengurutkan bilangan acak","Menghapus tanda panah"], correct:"A"},

  // MOTS (20 soal)
  {q:"Tunjukkan posisi 2/5 pada garis bilangan.", options:["0,2","0,25","0,4","0,5"], correct:"C"},
  {q:"Urutkan 1/2, 3/4, 1/4!", options:["1/4, 1/2, 3/4","1/2, 1/4, 3/4","3/4, 1/4, 1/2","1/4, 3/4, 1/2"], correct:"A"},
  {q:"Bandingkan 2/3 dan 3/5.", options:["2/3 > 3/5","2/3 < 3/5","2/3 = 3/5","Tidak dapat ditentukan"], correct:"A"},
  {q:"Bilangan 15 dapat dinyatakan sebagai ...", options:["10 + 5","7 + 6","9 + 6","Semua benar"], correct:"D"},
  {q:"Manakah yang setara dengan 2/4?", options:["1/2","3/4","1/4","2/3"], correct:"A"},
  {q:"Tentukan lokasi bilangan 9 pada garis bilangan!", options:["9 langkah dari 0","5 langkah dari 0","7 langkah dari 0","10 langkah dari 0"], correct:"A"},
  {q:"Tentukan bilangan yang berada antara 1/4 dan 3/4.", options:["1/2","1/3","2/3","1/8"], correct:"A"},
  {q:"Bilangan 20 dapat dibentuk dari ...", options:["10+10","5×4","40÷2","Semua benar"], correct:"D"},
  {q:"3/6 bernilai sama dengan ...", options:["1/2","1/3","2/3","3/4"], correct:"A"},
  {q:"Pada garis bilangan, 8 berada ... dari 3.", options:["5 langkah ke kanan","5 langkah ke kiri","3 langkah ke kanan","3 langkah ke kiri"], correct:"A"},
  {q:"Hasil operasi 12 - 5 dapat dinyatakan pada garis bilangan dengan ...", options:["Melompat ke kanan 5 langkah","Melompat ke kiri 5 langkah","Tidak bergerak","Melompat ke kiri 12 langkah"], correct:"B"},
  {q:"1/8 lebih kecil dari 1/4 karena ...", options:["Penyebut lebih besar","Penyebut lebih kecil","Pembilang lebih besar","Pembilang lebih kecil"], correct:"A"},
  {q:"Urutkan 2/3, 4/6, 3/3!", options:["4/6, 2/3, 3/3","2/3, 4/6, 3/3","3/3, 2/3, 4/6","2/3, 3/3, 4/6"], correct:"B"},
  {q:"Operasi yang menghasilkan 18 adalah ...", options:["9×2","36÷2","20−2","Semua benar"], correct:"D"},
  {q:"Bilangan 30 dapat dinyatakan sebagai ...", options:["5×6","3×10","15+15","Semua benar"], correct:"D"},
  {q:"Pecahan manakah yang lebih besar? 4/5 atau 3/5", options:["4/5","3/5","Sama","Tidak dapat dibandingkan"], correct:"A"},
  {q:"Tentukan nilai 6÷2!", options:["2","3","4","5"], correct:"B"},
  {q:"Tentukan hasil 4×3!", options:["7","10","12","14"], correct:"C"},
  {q:"Bilangan yang terletak antara 10 dan 20 adalah ...", options:["5","8","15","25"], correct:"C"},

  // HOTS (13 soal)
  {q:"Kesimpulan dari hubungan pembilang–penyebut pada 1/2 dan 1/4 adalah ...", options:["Semakin besar penyebut, nilai pecahan makin kecil","Semakin besar penyebut, nilai pecahan makin besar","Tidak ada hubungan","Nilai acak"], correct:"A"},
  {q:"Buat garis bilangan yang menunjukkan 1/3. Manakah nilai yang benar?", options:["0,33","0,5","0,75","0,1"], correct:"A"},
  {q:"Jarak rumah ke sekolah 3 km. Andi sudah berjalan 2/3. Berapa km yang telah ia tempuh?", options:["1 km","2 km","3 km","4 km"], correct:"B"},
  {q:"Untuk mendapatkan angka 24, operasi paling efisien adalah ...", options:["6×4","12+12","48÷2","Semua sama efisien"], correct:"A"},
  {q:"Manakah model garis bilangan yang benar untuk 5/6?", options:["0,8","0,6","0,5","0,3"], correct:"A"},
  {q:"Bilangan 50 dapat dibuat dengan berbagai operasi. Manakah yang paling efisien?", options:["10×5","25+25","100÷2","Semua sama"], correct:"A"},
  {q:"Sebuah mobil menempuh 3/5 perjalanan. Jika total 50 km, berapa km sudah ditempuh?", options:["20","25","30","35"], correct:"C"},
  {q:"Pecahan 2/3 dan 4/6 memiliki nilai ...", options:["Berbeda","Sama","Tidak diketahui","Tergantung konteks"], correct:"B"},
  {q:"Dari operasi berikut, mana yang membentuk bilangan 36?", options:["6×6","18×2","72÷2","Semua benar"], correct:"D"},
  {q:"Untuk menjelaskan waktu 3/4 jam, garis bilangan menunjukkan ...", options:["0,75 jam","0,5 jam","1 jam","0,25 jam"], correct:"A"},
  {q:"Bentuk operasi paling efisien menghasilkan 100 adalah ...", options:["50+50","25×4","20×5","Semua efisien"], correct:"D"},
  {q:"Dalam masalah konteks, 1/2 liter lebih banyak dari 1/4 liter karena ...", options:["Pembilang lebih besar","Penyebut lebih kecil","Volume lebih besar","Semua benar"], correct:"D"},
  {q:"Garis bilangan menunjukkan titik di 0,9. Pecahan yang mendekati nilai itu adalah ...", options:["1/2","3/4","9/10","2/3"], correct:"C"}
];

for (let i = 1; i <= 50; i++) {
  questions.push({
    q: `Soal nomor ${i}: (contoh soal akan diisi sesuai spesifikasi materi)`,
    options: ["A", "B", "C", "D"],
    correct: "A"
  });
}

// ================= RENDER SOAL =================
let quizForm = document.getElementById('quizForm');

questions.forEach((item, index) => {
  let div = document.createElement('div');
  div.className = 'question';

  div.innerHTML = `<p><b>${index + 1}. ${item.q}</b></p>`;

  let opts = document.createElement('div');
  opts.className = 'options';

  item.options.forEach(op => {
    opts.innerHTML += `
      <label>
        <input type='radio' name='q${index}' value='${op}'> ${op}
      </label>`;
  });

  div.appendChild(opts);
  quizForm.appendChild(div);
});

// ================= SUBMIT =================
document.getElementById('submitBtn').addEventListener('click', submitQuiz);

function submitQuiz() {
  clearInterval(timer);

  let score = 0;

  questions.forEach((item, index) => {
    let selected = document.querySelector(`input[name='q${index}']:checked`);
    if (selected && selected.value === item.correct) score++;
  });

  document.getElementById('result').innerHTML = `<h3>Skor Anda: ${score} dari 50</h3>`;
}
