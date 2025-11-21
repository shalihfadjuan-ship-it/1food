// URL placeholder gambar
const PLACEHOLDER_IMG =
  "https://placehold.co/600x400/4a4e69/FFFFFF?text=Resep+Pengguna";

// Counter untuk ID resep baru
let recipeIdCounter = 1;

// --- Utilitas Pesan (Untuk notifikasi sederhana) ---
function showMessage(message, isError = false) {
  const msgBox = document.getElementById("message-box");
  msgBox.textContent = message;
  // Gunakan kelas CSS untuk styling error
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

// --- Data Resep (Statis + Dinamis) ---
let allRecipes = {
  // --- Data Resep Statis (Hardcoded) ---

  ratatouille: {
    title: "Ratatouille",
    ingredients: [
      "2 buah Zucchini/ Zukini (saya ganti timun)",
      "4 buah tomat",
      "2 buah terong",
      "Bahan saus",
      "2 buah tomat",
      "1 buah paprika (saya ganti Paprika powder)",
      "1 buah bawang bombai",
      "6 siung bawang putih",
      "1 batang rosmery fresh (saya ganti dried rosmary)",
      "Secukupnya Italian herb (dried)",
      "Secukupnya olive oil",
      "Sejumput garam",
      "Sejumput kaldu jamur",
      "Secukupnya bahan dari terong zukini dan tomat",
    ],
    steps: [
      "1. Pertama cuci semua bahan terlebih dahulu lalu sisihkan.",
      "2. Didihkan air rendam tomat selama kurleb 1 menit, sebelum direndam bisa kerat dulu kulit tomatnya agar mudah dikupas kulitnya.",
      "3. Setelah itu potong-potong tipis semua bahan sisihkan.",
      "4. Untuk bahan saus potong-potong kecil tomat dan paprika (cuma karna ga ada paprika jadi saya skip) beri sedikit bahan dari tomat timun dan terongnya.",
      "5. Tumis bawang bombai dan bawang putih sampai harum masukkan tomat timun dan terong lalu beri seosening, setelah itu blender sampai halus seperti pasta sisihkan.",
      "6. Setelah itu ambil wadah beri saus dibawahnya sedikit susun tomat-timun-terong secara bergantian sampai penuh, setelah itu olesi dengan olive oil taburi dengan rosmary dan Italia herb.",
      "7. Setelah itu panggang dalam oven suhu 160°C selama kurleb 50 menit/sampai matang angkat dan dinginkan.",
      "8. Ratatouille siap disajikan",
    ],
    isUserRecipe: false,
    countryCode: "fr",
    image: "ratatoille.jpg",
    userId: "Redaksi",
    rating: 5,
  },
  "related-udon": {
    title: "Niku Udon",
    ingredients: [
      "300 gram tetelan sapi",
      "1 liter air",
      "1 sdt bubuk dashi halal (bisa ganti kaldu jamur/sapi)",
      "2 sdm Kikkoman Shoyu (kecap asin Jepang)",
      "2 sdm Kikkoman Sauce Manis khas jepang",
      "secukupnya Gula",
      "secukupnya Garam",
      "Toping Daging (Niku)",
      "300 gram tetelan, iris setipis mungkin",
      "1 buah bawang bombay, iris tipis",
      "Kaldu sapi yang sudah di beri Dashi",
      "secukupnya Garam",
      "secukupnya Gula",
      "1/2 sdt Minyak wijen",
      "1 sdm Kikkoman Sauce Manis",
      "1 sdm Kikkoman Shoyu",
      "Pelengkap : ",
      "Cabai rawit, potong halus untuk topping",
      "Daun Bawang Iris halus",
      "opsional Tenkatsu (remah tempura)",
      "Telur rebus metode didihkan api, masukan telur ke dalam panci lalu tutup diamkan 12 menit lalu, di masukkan ke dalam air es (tekstur akan lumer di mulut, halus dan nikmat)",
    ],
    steps: [
      "1. Rebus tetelan dalam air mendidih 5 menit, buang airnya (untuk menghilangkan kotoran & bau).",
      "2. Ganti air, Masak sampai empuk (±1–1,5 jam atau presto 25 menit).",
      "3. Angkat, saring kaldunya, dan iris tipis daging tetelan.",
      "4. Panaskan kembali kaldu tetelan. Tambahkan bubuk dashi, Kikkoman Shoyu, Kikkoman Manis, gula, dan mirin halal.",
      "5. Aduk rata, koreksi rasa — kuahnya harus gurih, sedikit manis, dan ringan.",
      "6. Tumis bawang bombai hingga harum. Sampai keemasan dengan api kecil supaya mengkaramel.",
      "7. Masukkan tetelan rebus, lalu bumbui dengan Kikkoman Shoyu, Kikkoman Manis, gula, dan minyak wijen.",
      "8. Tambahkan kaldu sapi sedikit, Masak hingga sedikit mengkaramel dan harum. Dengan api kecil supaya tetap simmer.",
      "9. Rebus mi udon sesuai petunjuk kemasan, tiriskan. Siapkan dalam mangkuk saji.",
      "10. Tuang kuah kaldu panas ke mangkuk berisi udon. Letakkan topping daging tumis di atasnya.",
      "11. Tambahkan telur setengah matang, (maaf jika telur saya tidak setengah matang karena kelamaan) taburan daun bawang, tenkasu, dan cabai rawit potong segar di atasnya.",
    ],
    isUserRecipe: false,
    countryCode: "jp",
    image: "udon.jpg",
    userId: "Redaksi",
    rating: 5,
  },
  "related-kimchi": {
    title: "Kimchi",
    ingredients: [
      "600 gram sawi putih atau 3 sawi ukuran sedang. ",
      "Garam secukupnya.",
      "2 buah wortel.",
      "Daun bawang sesuai selera.",
      "1 gelas air.",
      "1 sendok makan tepung beras.",
      "2 sendok teh gula pasir.",
      "5 siung bawang putih.",
      "¼ bawang bombai.",
      "1 ruas jari jahe.",
      "5 sendok makan kecap ikan.",
      "6 sendok bubuk cabai.",
    ],
    steps: [
      "1. Belah sawi dengan posisi memanjang (vertikal) lalu cuci bersih.",
      "2. Baluri dengan garam secara merata ke permukaan dan sela-selanya.",
      "3. Diamkan sawi yang telah dilumuri selama dua jam.",
      "4. Aduk sambil bolak-balik setiap 30 menit.",
      "5. Sambil menunggu bumbu meresap, parut wortel secara memanjang. ",
      "6. Setelah itu, potong-potong daun bawang.",
      "7. Campurkan tepung beras dan air sampai rata di dalam wajan.",
      "8. Usai teraduk rata, didihkan campuran tersebut.",
      "9. Ketika sudah mendidih, masukan gula pasir dan aduk sampai larut dan konsistensinya mengental. Matikan api dan sisihkan. ",
      "10. Haluskan bawang putih, bawang bombay, dan jahe.",
      "11. Campurkan ke dalam adonan tepung beras tadi.",
      "12. Tambahkan kecap ikan dan bubuk cabai ke dalamnya. Lalu aduk sampai rata. ",
      "13. Campurkan wortel dan daun bawang ke dalamnya, aduk rata.",
      "14. Cuci bersih sawi yang sudah didiamkan selama dua jam.",
      "15. Balurkan racikan bumbu pada sawi sampai merata. ",
      "16. Kemudian simpan sawi ke wadah kedap udara dan biarkan selama dua hari di suhu ruang.",
      "17. Jika air telah mengeluarkan busa, artinya kimchi siap kamu santap.",
    ],
    isUserRecipe: false,
    countryCode: "kr",
    image: "kimchi.jpg",
    userId: "Redaksi",
    rating: 5,
  },
  tacos: {
    title: "Tacos",
    ingredients: [
      "250 gram ayam (fillet).",
      "1 buah paprika.",
      "1 sdt merica bubuk.",
      "Garam 1/2 sdt atau sesuai selera.",
      "200 gram jamur kancing segar.",
      "1 sdt kaldu bubuk.",
      "1 sdm cabe bubuk.",
      "Tortilla atau kulit taco khusus (tersedia di supermarket).",
      "Bahan Tambahan : ",
      "Daun selada.",
      "Paprika merah.",
      "Paprika hijau.",
      "Mayonnaise.",
      "Saus sambal.",
    ],
    steps: [
      "Langkah 1 ",
      "Cuci bersih ayam, lalu cincang atau potong kotak dadu sesuai selera. Selanjutnya, marinasi ayam dengan sedikit lada dan garam (simpan di kulkas ± 30 menit). ",

      "Langkah 2",
      "Sambil menunggu ayam, rendam jamur dengan campuran air garam dan perasaan jeruk lemon atau nipis (diamkan ± 15 menit). Lalu, peras jamur dan cincang jamur hingga halus, sisihkan. ",

      "Langkah 3",
      "Panaskan wajan, tumis jamur hingga kehilangan kadar airnya. Tambahkan 1 sendok makan margarin dan daging ayam cincang, masak hingga harum. Lalu, tuangkan sedikit air dan tambahkan semua bumbu, masak hingga matang. ",

      "Langkah 4",
      "Tambahkan ¼ gelas air dan 2 sendok teh terigu ke dalam adonan isian, aduk rata dan masak hingga mengental. Selanjutnya, masukkan potongan paprika, aduk rata sebentar angkat dan sisihkan.",

      "Langkah 5",
      "Jika menggunakan tortilla ukuran biasa, cetak setiap lembarnya membentuk lingkaran (bisa menggunakan gelas). Panaskan wajan tanpa diolesi apa pun dengan api sedang, pastikan wajan dalam kondisi panas. Lalu, letakkan tortilla hingga matang, tapi jangan terlalu kering agar mudah dilipat.",

      "Langkah 6",
      "Setelah matang, ambil tortilla atau kulit taco yang sudah matang. Lalu,isi dengan isian taco dan tambahkan daun selada, paprika, saus, dan mayo sesuai selera.",
    ],
    isUserRecipe: false,
    countryCode: "mx",
    image: "tacos.jpg",
    userId: "Redaksi",
    rating: 5,
  },
  bratwurs: {
    title: "Bratwurst",
    ingredients: [
      "500 gram ayam gram",
      "1/2 bawang bombay",
      "2 sdm tepung tapioka",
      "2 sdm minyak bawang putih",
      "1 sdm bawang putih bubuk",
      "1 sdt lada hitam bubuk",
      "1 sdt garam",
      "1 sdt baking powder",
      "1 butir telur",
      "50 gram es batu",
      "1 sdm bubuk parsley",
      "1/2 blok keju mozarella",
      "selongsong kolagen",
    ],
    steps: [
      "1. Siapkan chopper, masukkan ayam filet, bawang bombay, minyak bawang, bawang putih bubuk, lada hitam, baking powder, telur, tapioka, dan bubuk parsley.",
      "2. Tambahkan es batu, lalu proses hingga semua bahan tercampur rata.",
      "3. Masukkan potongan keju mozzarella, lalu aduk rata.",
      "4. Masukkan adonan ke dalam plastik segitiga, gunting ujungnya, lalu masukkan ke dalam selongsong kolagen.",
      "5. Setelah itu, ikat tengahnya supaya bisa menjadi beberapa bagian, lalu kukus selama 7 menit.",
      "6. Setelah matang, angkat dan pindahkan di atas piring.",
      "7. Sosis bratwurst keju lumer siap disajikan.",
    ],
    isUserRecipe: false,
    countryCode: "de",
    image: "bratwurs.jpg",
    userId: "Redaksi",
    rating: 5,
  },
  gyoza: {
    title: "Gyoza",
    ingredients: [
      "30 lembar kulit pangsit.",
      "Minyak goreng secukupnya.",
      "Air secukupnya.",
      "Bahan isian:",
      "500 gram dada ayam cincang.",
      "2 siung bawang putih, haluskan.",
      "2 sdm saus tiram.",
      "1 sdm minyak wijen.",
      "1 ruas jari jahe, haluskan.",
      "2 batang daun bawang, iris tipis.",
      "1 sdt penyedap rasa.",
      "½ sdt gula pasir.",
      "Bahan saus:",
      "2 sdm soy sauce.",
      "1 sdm cuka beras.",
      "2 sdm minyak wijen.",
    ],
    steps: [
      "1. Campurkan semua bahan isi, kemudian aduk hingga semuanya merata.",
      "2. Kemudian, ambil selembar kulit pangsit, isi dengan campuran bahan isi.",
      "3. Lanjutnya dengan melipat kulit pangsit. Kemudian, pertemukan kedua sisi dan lipat-lipat pinggiran kulit.",
      "4. Selanjutnya, ulangi hingga adonan habis.",
      "5. Panaskan wajan anti lengket, oleskan dengan minyak goreng. Selanjutnya nyalakan api dengan ukuran kecil.",
      "6. Susun dengan posisi daging berada di bawah. Kemudian, masak hingga gyoza kuning kecokelatan.",
      "7. Kemudian, masukkan air matang, tutup wajan. Pastikan air menutupi ¼ bagian gyoza. Selanjutnya pastikan masak hingga air menyusut.",
      "8. Setelah air menyusut, masak sebentar, dan gyoza siap disajikan dengan saus cocolan.",
      "UNTUK PEMBUATAN SAUS : ",
      "Campurkan semua bahan menjadi satu. Aduk rata dan siap disajikan bersama gyoza.",
    ],
    isUserRecipe: false,
    countryCode: "jp",
    image: "gyoza.jpg",
    userId: "Redaksi",
    rating: 5,
  },
  baklava: {
    title: "Baklava",
    ingredients: [
      "Phyllo sheets",
      "Mentega cair",
      "Creamcheese",
      "Santan",
      "Simple syrup",
    ],
    steps: [
      "1. Siapkan lembar phyllo di atas alas kerja, olesi dengan mentega cair, gulung menggunakan sedotan stainless (bisa gunakan sumpit), lalu rekatkan hingga membentuk kerutan. lepaskan dari sedotan, satukan bagian ujung hingga berbentuk bracelet.",
      "2. Olesi permukaannya bracelet dengan mentega cair, panggang dalam oven suhu 180C selama 20-25 menit.",
      "3. Haluskan creamcheese, tambahkan kental manis, Sasa Santan Omega 3, dan non dairy whipping cream, mixer hingga mengembang.",
      "4. Angkat bracelet dari oven, siram dengan air gula (simple syrup), beri isian cream, tambahkan topping pistachio dan kelopak mawar.",
    ],
    isUserRecipe: false,
    countryCode: "tr",
    image: "baklava.jpg",
    userId: "Redaksi",
    rating: 5,
  },
  // Resep dinamis (yang ditambahkan pengguna) akan masuk ke sini
};

// --- Logika Rendering UI ---

function createRecipeCard(recipe, idKey) {
  // Membuat kartu resep baru, baik statis maupun buatan pengguna
  const item = document.createElement("div");
  item.className = "related-item recipe-card";
  item.setAttribute("data-product-id", idKey);

  // Gunakan gambar dari data resep
  const imgSrc = recipe.image;

  // Batasi deskripsi dari bahan-bahan untuk kartu tampilan
  const descriptionSource = recipe.ingredients.join(", ");
  const shortDescription =
    descriptionSource.length > 150
      ? descriptionSource.substring(0, 150) + "..."
      : descriptionSource;

  const displayUserId = recipe.userId || "Pengguna Lokal";
  const flagIcon = recipe.countryCode
    ? `<span class="fi fi-${recipe.countryCode}"></span>`
    : "";
  const userTag = recipe.isUserRecipe
    ? '<i class="bi bi-people-fill" style="color: var(--primary); margin-left: 5px;"></i>'
    : "";

  const starIcons = Array(recipe.rating)
    .fill('<i class="bi bi-star-fill"></i>')
    .join("");

  item.innerHTML = `
          <img src="${imgSrc}" alt="${recipe.title}" onerror="this.onerror=null;this.src='${PLACEHOLDER_IMG}'" />
          <div class="item-details">
            <h4>${recipe.title} ${flagIcon} ${userTag}</h4>
            <p class="user-info">Oleh: ${displayUserId}</p>
            <p class="item-description">
              ${shortDescription}
            </p>
            <div class="item-rating">${starIcons}</div>
            <button class="action-btn recipe-btn" data-product-id="${idKey}">
              Lihat Resep
            </button>
          </div>
        `;

  // Tambahkan event listener untuk tombol "Lihat Resep" pada kartu
  item.querySelector(".recipe-btn").addEventListener("click", function (e) {
    e.preventDefault();
    showRecipe(this.getAttribute("data-product-id"));
  });

  return item;
}

function renderRelatedProducts() {
  // Fungsi utama untuk menampilkan semua resep di related-container
  const container = document.getElementById("related-container");
  container.innerHTML = ""; // Bersihkan kontainer sebelum merender ulang

  // Mengubah objek resep menjadi array key-value
  const recipeArray = Object.keys(allRecipes).map((key) => ({
    id: key,
    data: allRecipes[key],
  }));

  // Render semua resep ke dalam container
  recipeArray.forEach((item) => {
    const newCard = createRecipeCard(item.data, item.id);
    container.appendChild(newCard);
  });

  // Pastikan tombol produk utama juga berfungsi
  attachMainRecipeListener();
}

function attachMainRecipeListener() {
  // Memastikan tombol Ratatouille utama memanggil modal
  document.querySelector(".main-product .recipe-btn").onclick = function (e) {
    e.preventDefault();
    showRecipe("ratatouille");
  };
}

function getRecipeData(productId) {
  // Mengambil data resep berdasarkan ID
  return allRecipes[productId];
}

function showRecipe(productId) {
  // Menampilkan modal detail resep
  const data = getRecipeData(productId);

  const modal = document.getElementById("recipe-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalIngredients = document.getElementById("modal-ingredients");
  const modalSteps = document.getElementById("modal-steps");
  const modalUserId = document.getElementById("modal-user-id");

  if (!data) {
    modalTitle.textContent = "Resep Tidak Ditemukan";
    modalIngredients.innerHTML =
      "<li>Data resep untuk produk ini belum tersedia.</li>";
    modalSteps.innerHTML = "";
    modalUserId.textContent = "";
  } else {
    modalTitle.textContent = data.title;

    // Data ingredients dan steps sudah berupa array
    modalIngredients.innerHTML = data.ingredients
      .map((item) => `<li>${item}</li>`)
      .join("");

    modalSteps.innerHTML = data.steps
      .map((item) => `<li>${item}</li>`)
      .join("");

    modalUserId.textContent = `Oleh: ${data.userId || "Pengguna Lokal"}`;
  }

  modal.style.display = "block";
}

// --- Fungsi Kontrol Modal ---
window.openRecipeInputModal = function () {
  // Fungsi yang dipanggil oleh tombol "Share Your Recipe"
  document.getElementById("input-recipe-modal").style.display = "block";
};

window.closeModal = function (modalId) {
  // Fungsi untuk menutup modal
  document.getElementById(modalId).style.display = "none";
  if (modalId === "input-recipe-modal") {
    // Reset form setelah ditutup
    document.getElementById("recipe-input-form").reset();
  }
};

window.onclick = function (event) {
  // Menutup modal jika mengklik di luar area konten modal
  const recipeModal = document.getElementById("recipe-modal");
  const inputModal = document.getElementById("input-recipe-modal");
  if (event.target == recipeModal) {
    recipeModal.style.display = "none";
  }
  if (event.target == inputModal) {
    inputModal.style.display = "none";
  }
};

// --- Handler Pengiriman Resep (Penyimpanan Lokal) ---

document
  .getElementById("recipe-input-form")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const form = event.target;
    const recipeName = form.elements["recipe-name"].value;
    const photoInput = form.elements["recipe-photo"];
    const ingredientsText = form.elements["recipe-ingredients"].value.trim();
    const stepsText = form.elements["recipe-steps"].value.trim();

    if (
      !recipeName ||
      !ingredientsText ||
      !stepsText ||
      photoInput.files.length === 0
    ) {
      showMessage("Semua bidang harus diisi, termasuk foto.", true);
      return;
    }

    const photoFile = photoInput.files[0];
    let imageSrc = PLACEHOLDER_IMG;

    // 1. Baca file yang diupload dan konversi ke Data URL
    try {
      imageSrc = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(photoFile);
      });
    } catch (error) {
      console.error("Gagal membaca file foto:", error);
      showMessage("Gagal memuat foto. Menggunakan gambar placeholder.", true);
      imageSrc = PLACEHOLDER_IMG;
    }

    // Buat ID unik sementara
    const newId = `user-${recipeIdCounter++}`;
    const newRecipe = {
      title: recipeName,

      ingredients: ingredientsText.split("\n").filter(Boolean),
      steps: stepsText.split("\n").filter(Boolean),
      isUserRecipe: true,
      countryCode: "id",
      image: imageSrc, //
      userId: "Anda",
      rating: 5,
    };

    allRecipes[newId] = newRecipe;
    renderRelatedProducts();

    showMessage(`Resep "${recipeName}" berhasil ditambahkan!`);
    closeModal("input-recipe-modal");
  });

// --- Eksekusi Utama ---

document.addEventListener("DOMContentLoaded", () => {
  const navbarNav = document.querySelector(".navbar-nav");
  const menu = document.querySelector("#menu");

  menu.addEventListener("click", function (e) {
    e.preventDefault();
    navbarNav.classList.toggle("active");
  });

  document.addEventListener("click", function (e) {
    if (menu && !menu.contains(e.target) && !navbarNav.contains(e.target)) {
      navbarNav.classList.remove("active");
    }
  });

  // Panggil rendering saat halaman selesai dimuat
  renderRelatedProducts();
});
