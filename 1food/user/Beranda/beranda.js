// Utilitas Pesan (showMessage) - Didefinisikan ulang untuk memastikan ketersediaan
function showMessage(message, isError = false) {
  let msgBox = document.getElementById("message-box");
  if (!msgBox) {
    // Jika kotak pesan tidak ada (halaman ini), kita akan gunakan log sederhana
    console.log(`[Notification] ${message} (Error: ${isError})`);
    return;
  }

  msgBox.textContent = message;
  msgBox.className = isError ? "error" : "";
  msgBox.style.display = "block";

  setTimeout(() => {
    msgBox.style.opacity = 1;
  }, 10);

  setTimeout(() => {
    msgBox.style.opacity = 0;
    setTimeout(() => (msgBox.style.display = "none"), 500);
  }, 3000);
}

// Data Resep Statis untuk bagian TRENDING
const recipeData = {
  "Sate Madura": {
    title: "Resep Sate Madura",
    ingredients: [
      "500g daging ayam fillet (potong dadu)",
      "20 tusuk sate",
      "250 gram kacang tanah goreng",
      "200 ml air / secukupnya",
      "5 siung bawang putih",
      "2 buah cabe merah",
      "1 keping gula merah",
    ],
    steps: [
      "1. Siapkan bahan bahan, paling enak pakai ayam paha fillet, tp kali ini aku pakai fille dada yg ditambah kulit yg sdh direbus sebentar - potong daging ayam/kulit sebesar 1 ruas jari.",
      "2. Buat bumbu kacang dulu, goreng kacang, bawang, cabe hingga layu, haluskan dgn blender/chopper, tambahkan air dan masak hingga pecah minyak.",
      "3. Tusuk daging dan kulit atau mix, beri 1/2 sdm bumbu per 10 tusuknya.",
      "4. Beri kecap manis sedikit, mix hingga rata dengan cara membolak balikkan tusuk sate nya.",
      "5. Bakar diatas arang arau grill pan yang panas sebentar aja, krn ayam cepat sekali matang, jangan sampai over cooked, balik seketika saat berubah warna.",
      "6. Sajikan bersama bumbu, irisan cabe, kecap dan lontong.. karena ini sudah sore dan nengahku sdh intake karbo, akhirnya dimakan begini saja,.. yummm..",
    ],
  },
  "Soto Lamongan": {
    title: "Resep Soto Ayam Khas Lamongan",
    ingredients: [
      " Bahan Marinasi : 1 ekor ayam kampung (aku pakai broiler potong 10)",
      "1 buah jeruk nipis",
      "Bahan Aromatik Cemplung : 2 batang serai, geprek",
      "2 cm lengkuas, geprek",
      "2 lembar daun salam",
      "5 lembar daun jeruk (buang tulang daun tengah)",
      "Bahan Tambahan : 2 batang daun bawang, iris sedang (bagi 2)",
      "1/2 sdt lada bubuk",
      "1 sdt kaldu jamur bubuk (totole)",
      "2 sdt gula pasir",
      "1 sdt bawang putih goreng, remas",
      "1 sdm garam",
      "1,5 liter air bersih",
      "4 sdm minyak goreng untuk menumis",
      "Bumbu Dihaluskan : 6 siung bawang merah",
      "6 siung bawang putih",
      "4 butir kemiri, sangrai",
      "3 cm jahe",
      "3 cm kunyit",
      "1 sdt ketumbar bubuk",
      "1/4 sdt jinten",
      "Bahan Pelengkap : 1 bks soun",
      "5 butir telur rebus, potong 2",
      "Kol / kubis, iris tipis",
      "Bubuk koya (dari 4 kerupuk udang besar + 1 sdm bawang putih goreng)",
      "Jeruk nipis",
      "Daun seledri, iris sedang",
      "Sambal cabai rawit merah",
      "Bawang merah goreng (taburan/opsional)",
    ],
    steps: [
      "1. Ayam yang sudah dipotong dan dicuci bersih, diberi perasan air jeruk nipis. Lalu diamkan sekitar 15 menit atau lebih, kemudian bilas.",
      "2. Didihkan air dalam panci. Bila sudah mendidih, masukkan ayam beserta bumbu aromatik cemplungnya. Lalu masak dengan api sedang cenderung kecil.",
      "3. Siapkan wajan, tumis dengan minyak bumbu yang sudah dihaluskan sampai wangi. Lalu beri irisan daun bawang 1 batang kemudian aduk rata. Lalu masukkan tumisan bumbu tadi ke panci yang berisi ayam.",
      "4. Masukkan garam, gula pasir, lada dan kaldu jamur lalu aduk rata. Cek rasaanya. Bila ayam sudah empuk, sesaat sebelum dimatikan api kompornya masukkan irisan daun bawang 1 batang serta beri taburan bawang putih goreng yang di remas. Ayamnya bisa diangkat untuk disuwir dagingnya (kalau mau utuh juga boleh).",
      "5. Sambal : rebus cabai rawit. Setelah cukup matang angkat lalu tiriskan, letakkan di cobek dan beri sedikit garam. Lalu ulek sampai cukup halus. Sisihkan.",
      "6. Sohun : didihkan air lalu masukkan sohun sampai cukup lunak. Angkat dan tiriskan.",
      "7. Bawang putih goreng untuk koya : 5 siung bawang putih iris tipis, lalu beri garam dan aduk sambil diremas perlahan agar getahnya keluar. Bilas beberapa kali sampai bersih lalu goreng sampai kekuningan (sebagian untuk taburan kuah soto).",
      "8. Bubuk koya : kerupuk udang dipotong kecil, lalu masukkan ke blender. Tambahkan bawang putih goreng, blender sampai halus.",
      "9. Penyajian : pada mangkuk masukkan nasi, di atasnya letakkan sohun dan irisan kol. Kemudian siram kuah soto, beri suwiran daging ayam, irisan telur rebus serta pelengkap lainnya.",
    ],
  },
  Pempek: {
    title: "Resep Pempek Palembang",
    ingredients: [
      "100 g Tepung terigu",
      "200 g Tepung tapioka",
      "300 ml Air",
      "2 siung Bawang putih halus",
      "1 sdt Garam",
      "1 sdt Kaldu bubuk",
      "1 sdm Minyak goreng",
      "1 butir telur + 1 butir untuk isian kapal selam",
    ],
    steps: [
      "1. Campur tepung terigu, bawang putih, garam, kaldu, dan air. Masak di api kecil sambil diaduk hingga mengental (adonan biang).",
      "2. Setelah hangat, tambahkan tepung tapioka sedikit demi sedikit, aduk rata.",
      "3. Uleni hingga adonan bisa dipulung",
      "4. Bentuk sesuai selera. saya lenjer dan kapal selam, utk kapal selam kita isi dengan telur kocok ya.",
      "5. Rebus dalam air mendidih hingga mengapung, angkat dan tiriskan.",
      "6. Goreng mpek mpek hingga kecokelatan.",
    ],
  },
};

const recipeButtons = document.querySelectorAll(".trend-img .resep");
const modal = document.getElementById("recipe-modal");
const modalTitle = document.getElementById("modal-title");
const modalIngredients = document.getElementById("modal-ingredients");
const modalSteps = document.getElementById("modal-steps");
const modalCloseBtn = document.getElementById("modal-close-btn"); // Gunakan ID baru

function showRecipe(recipeName) {
  const data = recipeData[recipeName];

  if (!data) {
    modalTitle.textContent = "Resep Tidak Ditemukan";
    modalIngredients.innerHTML = "<li>Maaf, data resep belum tersedia.</li>";
    modalSteps.innerHTML = "<li>Cek kembali data resep di file JS.</li>";
  } else {
    modalTitle.textContent = data.title;

    // Isi daftar bahan
    modalIngredients.innerHTML = data.ingredients
      .map((item) => `<li>${item}</li>`)
      .join("");

    // Isi langkah-langkah
    modalSteps.innerHTML = data.steps
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  modal.style.display = "block";
}

// Memasang event listener ke tombol "Go to Recipe"
recipeButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();

    // Ambil H3 (Nama Resep) dari elemen induk terdekat
    const recipeContainer = this.closest(".trend-img > div");
    const recipeName = recipeContainer.querySelector("h3").textContent.trim();

    showRecipe(recipeName);
  });
});

// Menutup modal ketika tombol 'x' diklik
if (modalCloseBtn) {
  modalCloseBtn.onclick = function () {
    modal.style.display = "none";
  };
}

// Menutup modal ketika user mengklik di luar modal
window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// LOGIKA NAVBAR MOBILE (dipertahankan)
const navbarNav = document.querySelector(".navbar-nav");
const menu = document.querySelector("#menu");

menu.onclick = (e) => {
  e.preventDefault();
  navbarNav.classList.toggle("active");
};

document.addEventListener("click", function (e) {
  if (!menu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
