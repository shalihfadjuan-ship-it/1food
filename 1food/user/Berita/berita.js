const navbarNav = document.querySelector(".navbar-nav");
const menu = document.querySelector("#menu");

if (menu) {
  menu.onclick = (e) => {
    e.preventDefault();
    navbarNav.classList.toggle("active");
  };

  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target) && !navbarNav.contains(e.target)) {
      navbarNav.classList.remove("active");
    }
  });
}

// ---  KONTEN ARTIKEL ---
const relatedImages = document.querySelectorAll(
  ".related-articles .related-grid img"
);
const articleDetail = document.querySelector(".article-detail");
const articleHeader = articleDetail.querySelector(".article-header");
const articleContent = articleDetail.querySelector(".article-content");

function getRelatedArticleData(title) {
  const cleanTitle = title.replace(/\s\s+/g, " ").trim();

  switch (cleanTitle) {
    case "Makanan Kukusan Sehat, Budaya Kuliner Lokal dari Zaman Jawa Kuno yang Kini Viral":
      return {
        title: "Makanan Kukusan Sehat, Warisan Jawa Kuno yang Kembali Viral",
        meta: "Oleh: Team KumparanFOOD | 18 November 2025 | kumparan.com",
        subheading: "-",
        image: "berita1_1.jpg",
        bodyText1:
          "Belakangan viral di media sosial pedagang makanan kukusan yang diserbu generasi muda saat sedang mencari menu sarapan di pinggir jalan. Makanan lokal kukusan ini kembali ngetren yang padahal sudah menjadi kebiasaan makan masyarakat sejak zaman Jawa kuno.",
        bodyText2:
          "Umumnya, seporsi menu sarapan kukusan yang dijual berisi potongan dari aneka umbi seperti ubi jalar, ubi ungu, singkong, hingga labu kuning. Kemudian juga ada melengkapinya dengan pilihan jagung, pisang, kacang, hingga edamame.Seporsi kukusan ini pun kini dijual dengan harga sekitar Rp 5-10 ribu, tergantung isian yang dipilih. Para generasi muda beranggapan dengan mengonsumsi menu sarapan berupa menu kukusan bisa membuat tubuh lebih sehat.Nah, ternyata menurut pakar kuliner sekaligus Guru Besar Ilmu dan Teknologi Pangan Universitas Gadjah Mada (UGM) Prof. Dr. Ir. Murdijati-Gardjito, kebiasaan makan ala masyarakat lokal ini sudah menjadi bagian dari pengetahuan dan teknologi alami sejak zaman Jawa kuno.'Pengetahuan mengenai hasil bumi berkembang menjadi makanan untuk kesehatan. Ada pengetahuan bagaimana mengonsumsi makanan itu terbagi menjadi mutih, ngrowot, dan ngalong. Jadi, orang Jawa itu sudah punya teknologi alami sejak zaman kuno,' ujar Prof. Murdijati kepada kumparanFOOD.",
        galleryImage1: "berita1_2.jpg",
        galleryImage2: "polos.jpeg",
      };

    case "TNI AD Kirim Tim ke Singapura, Ikuti Pelatihan untuk Penguatan Program MBG":
      return {
        title:
          "TNI AD Kirim Tim ke Singapura, Ikuti Pelatihan untuk Penguatan Program MBG",
        meta: "Oleh:Haryanti Puspa Sari, Novianti Setuningsih| 12 Oktober 2025 | Tim Redaksi Kompas",
        subheading: ".",
        image: "berita2_1.jpg",
        bodyText1:
          "JAKARTA, KOMPAS.com - TNI Angkatan Darat (AD) mengirim 34 personel untuk mengikuti Pelatihan Manajemen Makanan Institusional atau Institutional Food Management Training di Army Combat Service Support Command (CSSCOM), Singapura pada 13–18 Oktober 2025. Rombongan yang terdiri dari 26 prajurit TNI AD, empat anggota Persit Kartika Chandra Kirana, tiga pendamping militer, dan satu peninjau tersebut berangkat dari Bandara Internasional Soekarno-Hatta, Jakarta, Minggu (12/10/2025). Pelatihan ini merupakan tindak lanjut dari hasil pertemuan antara Kepala Staf Angkatan Darat (KSAD) Jenderal TNI Maruli Simanjuntak dengan KSAD Singapura pada Juli 2025 lalu. Pertemuan itu membuka peluang kerja sama strategis dalam bidang ketahanan pangan dan penguatan program Makan Bergizi Gratis (MBG).",
        bodyText2:
          "Kepala Dinas Penerangan Angkatan Darat (Kadispenad) Brigjen TNI Wahyu Yudhayana mengatakan, keikutsertaan personel TNI AD dalam pelatihan ini menunjukkan kesungguhan TNI AD untuk memastikan keberhasilan program MBG melalui peningkatan kemampuan sumber daya manusia di bidang manajemen pangan dan gizi. “Pelatihan ini merupakan langkah konkret TNI AD dalam memperkuat sistem penyediaan makanan bergizi yang aman, efisien, dan berkelanjutan. Setelah kembali ke tanah air, seluruh peserta diproyeksikan untuk menjadi kader-kader yang diharapkan dapat menularkan ilmu yang diperoleh masing-masing, agar manfaatnya dirasakan secara luas,” kata Wahyu dalam keterangan tertulis, Minggu (12/10/2025). Wahyu menyebut, pelatihan ini juga menjadi bagian dari upaya TNI AD untuk mendukung kesejahteraan prajurit dan keluarganya melalui penyediaan makanan bergizi, sekaligus mendukung pemerintah dalam membangun generasi Indonesia yang sehat dan produktif.",
        galleryImage1: "polos.jpeg",
        galleryImage2: "polos.jpeg",
      };

    case "Akhir Cerita dari Restoran Legendaris di Inggris":
      return {
        title: "Akhir Cerita dari Restoran Legendaris di Inggris",
        meta: "Oleh: Tim detikFood | 1 November 2025 | detikJabar",
        subheading:
          "Restoran Legendaris Ini Tutup Setelah 15 Tahun Beroperasi, Pelanggan Sedih",
        image: "berita3_1.jpeg",
        bodyText1:
          "Jakarta - Setelah 15 tahun beroperasi, sebuah restoran legendaris di Inggris terpaksa menghentikan aktivitasnya dan membuat patah hati pelanggannya. Mumbai Spice, restoran yang menghidangkan sajian khas India itu resmi menutup layanannya.",
        bodyText2:
          "Pemilik Mumbai Spice juga mengaku telah melakukan berbagai cara untuk mempertahankan bisnisnya. Tetapi upaya kerasnya tetap saja tidak bisa menyelamatkan restoran yang beroperasi terseok-seok untuk menyambut pelanggan hingga hari terakhirnya.",
        galleryImage1: "polos.jpeg",
        galleryImage2: "polos.jpeg",
      };

    default:
      console.error(
        "Judul artikel tidak ditemukan dalam data simulasi:",
        title
      );
      return null;
  }
}

// Fungsi untuk mengganti semua konten di .article-detail
function updateArticleContent(data) {
  if (!data) return;

  // 1. Ganti Konten Header
  articleHeader.querySelector(".article-title").textContent = data.title;
  articleHeader.querySelector(".article-meta").textContent = data.meta;
  articleHeader.querySelector(".article-subheading").textContent =
    data.subheading;

  // 2. Ganti Highlight Image
  const highlightImage = document.querySelector(
    ".highlight-image-container img"
  );
  highlightImage.src = data.image;
  highlightImage.alt = data.title;

  // 3. Ganti Konten Paragraf

  let bodyTexts = articleContent.querySelectorAll(".body-text");

  if (bodyTexts.length < 2) {
    bodyTexts.forEach((p) => p.remove());

    const p1 = document.createElement("p");
    p1.classList.add("body-text");
    const p2 = document.createElement("p");
    p2.classList.add("body-text");

    const imageGallery = articleContent.querySelector(".image-gallery");

    if (imageGallery) {
      articleContent.insertBefore(p2, imageGallery);
      articleContent.insertBefore(p1, p2);
    } else {
      articleContent.appendChild(p1);
      articleContent.appendChild(p2);
    }

    bodyTexts = articleContent.querySelectorAll(".body-text");
  }

  if (bodyTexts.length >= 1) {
    bodyTexts[0].textContent = data.bodyText1;
  }
  if (bodyTexts.length >= 2) {
    bodyTexts[1].textContent = data.bodyText2;
  }

  for (let i = bodyTexts.length - 1; i >= 2; i--) {
    bodyTexts[i].remove();
  }

  const galleryImages = articleContent.querySelectorAll(".image-gallery img");
  if (galleryImages.length >= 1) {
    galleryImages[0].src = data.galleryImage1;
  }
  if (galleryImages.length >= 2) {
    galleryImages[1].src = data.galleryImage2;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Tambahkan Event Listener ke setiap gambar di artikel terkait
relatedImages.forEach((img) => {
  img.addEventListener("click", function (e) {
    e.preventDefault();

    const relatedItem = this.closest(".related-item");
    const articleTitle = relatedItem.querySelector(".item-info h4").textContent;

    const newArticleData = getRelatedArticleData(articleTitle);

    if (newArticleData) {
      updateArticleContent(newArticleData);
    } else {
      console.error("Data artikel tidak ditemukan untuk:", articleTitle);
    }
  });
});
