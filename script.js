const produk = [
  {
    id: 1,
    nama: "Lamborghini Huracán EVO",
    harga: 8500000000,
    gambar: "https://www.luxurysportcarsdubai.com/wp-content/uploads/2024/10/Rent-Lamborghini-Huracan-Evo-Coupe-in.jpg"
  },
  {
    id: 2,
    nama: "Ferrari 812 Superfast",
    harga: 9200000000,
    gambar: "https://bringatrailer.com/wp-content/uploads/2024/05/2018_ferrari_812-superfast_2018_ferrari_812-superfast_41f57ae1-fa1c-4a00-82fe-b34c27a7cd7f-evgc34-19978-12508.jpg"
  },
  {
    id: 3,
    nama: "Porsche 911 Carrera",
    harga: 4200000000,
    gambar: "https://media.ed.edmunds-media.com/porsche/911/2025/oem/2025_porsche_911_coupe_carrera-4-gts_fq_oem_1_1600.jpg"
  },
  {
    id: 4,
    nama: "Mercedes-Benz AMG GT",
    harga: 3900000000,
    gambar: "https://cdn.antaranews.com/cache/1200x800/2020/07/30/mercedes-amg-gt-2020-2.jpg"
  },
  {
    id: 5,
    nama: "BMW i8",
    harga: 3200000000,
    gambar: "https://imgcdnblog.carbay.com/wp-content/uploads/2015/05/27135129/03-2015-bmw-i8-fd-1.jpg"
  },
  {
    id: 6,
    nama: "Audi R8",
    harga: 4500000000,
    gambar: "https://cdn.motor1.com/images/mgl/VzM4p7/s1/audi-r8-japan-final-edition.jpg"
  },
  {
    id: 7,
    nama: "rolls royce phantom",
    harga: 19000000000,
    gambar: "https://autonesian.com/wp-content/uploads/2025/10/Rolls-Royce-Phantom-Centenary-1160x680.jpg"
  },
  {
    id: 8,
    nama: "rolls royce cullinan II",
    harga: 17000000000,
    gambar: "https://www.rollsroycelongisland.com/imagetag/3770/18/l/New-2025-Rolls-Royce-Cullinan-Series-II-1740848885.jpg"
  },
  {
    id: 9,
    nama: "mclaren p1",
    harga: 4000000000,
    gambar: "https://cdn.motor1.com/images/mgl/7nX6V/s1/elado-az-elso-legyartott-mclaren-p1.jpg"
  },
  {
    id: 10,
    nama: "bugatti chiron",
    harga: 46500000000,
    gambar: "https://imgcdnblog.carbay.com/wp-content/uploads/2019/02/08142939/bugatti-chiron-sport-110-ans-bugatti.jpg"
  },
  {
    id: 11,
    nama: "Alphard 2025",
    harga: 1000000000,
    gambar: "https://i.ytimg.com/vi/0cMOBq3UlME/maxresdefault.jpg"
  },
  {
    id: 12,
    nama: "Mustang GT",
    harga: 46500000000,
    gambar: "https://npr.brightspotcdn.com/dims4/default/65b934c/2147483647/strip/true/crop/3696x2276+0+103/resize/880x542!/quality/90/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F64%2F40%2F808ae0eb44648a59b3a52468456a%2Fmustang-front-left.jpg"
  }
];

function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const produkList = document.getElementById("produk-list");
const searchInput = document.getElementById("search-produk");

function renderProduk(data) {
  produkList.innerHTML = "";
  data.forEach(p => {
    produkList.innerHTML += `
      <div class="col-lg-4 col-md-6">
        <div class="card text-center">
          <img src="${p.gambar}" class="card-img-top" alt="${p.nama}">
          <div class="card-body">
            <h5 class="text-gold fw-bold">${p.nama}</h5>
            <p class="text-muted">Rp ${p.harga.toLocaleString()}</p>
            <button class="btn btn-gold me-2" onclick="tambahKeranjang(${p.id})">Tambah ke Keranjang</button>
            <button class="btn btn-fav" onclick="tambahFavorit(${p.id})">❤ Favorit</button>
          </div>
        </div>
      </div>
    `;
  });
}

if (produkList) {
  renderProduk(produk);

  searchInput.addEventListener("keyup", function () {
    const keyword = searchInput.value.toLowerCase();
    const hasil = produk.filter(p => p.nama.toLowerCase().includes(keyword));
    renderProduk(hasil);
  });
}

function tambahKeranjang(id) {
  let keranjang = getData("keranjang");
  const barang = produk.find(p => p.id === id);

  if (!keranjang.some(item => item.id === id)) {
    keranjang.push(barang);
    saveData("keranjang", keranjang);
    alert("Mobil ditambahkan ke keranjang!");
  } else {
    alert("Mobil sudah ada di keranjang!");
  }
}

function tambahFavorit(id) {
  let favorit = getData("favorit");
  const barang = produk.find(p => p.id === id);

  if (!favorit.some(item => item.id === id)) {
    favorit.push(barang);
    saveData("favorit", favorit);
    alert("Mobil ditambahkan ke favorit!");
  } else {
    alert("Mobil sudah ada di favorit!");
  }
}

const keranjangList = document.getElementById("keranjang-list");

if (keranjangList) {
  let keranjang = getData("keranjang");
  let total = 0;

  if (keranjang.length === 0) {
    keranjangList.innerHTML = `<p class="text-center text-muted">Keranjang Anda masih kosong.</p>`;
  } else {
    keranjang.forEach(p => {
      total += p.harga;

      keranjangList.innerHTML += `
        <div class="col-md-4">
          <div class="card text-center">
            <img src="${p.gambar}" class="card-img-top">
            <div class="card-body">
              <h5 class="text-gold fw-bold">${p.nama}</h5>
              <p class="text-muted">Rp ${p.harga.toLocaleString()}</p>
            </div>
          </div>
        </div>
      `;
    });

    document.getElementById("total-harga").innerText = "Rp " + total.toLocaleString();
    document.getElementById("checkout-section").classList.remove("d-none");
  }
}

function kosongkanKeranjang() {
  localStorage.removeItem("keranjang");
  alert("Keranjang dikosongkan!");
  location.reload();
}

function tampilkanFormBeli() {
  document.getElementById("form-beli").classList.remove("d-none");
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

function prosesPembelian(event) {
  event.preventDefault();
  alert("Pesanan berhasil dikirim!");
  localStorage.removeItem("keranjang");
  location.reload();
}

const favoritList = document.getElementById("favorit-list");

if (favoritList) {
  let favorit = getData("favorit");

  if (favorit.length === 0) {
    favoritList.innerHTML = `<p class="text-center text-muted">Belum ada mobil favorit.</p>`;
  } else {
    favorit.forEach(p => {
      favoritList.innerHTML += `
        <div class="col-md-4">
          <div class="card text-center">
            <img src="${p.gambar}" class="card-img-top">
            <div class="card-body">
              <h5 class="text-gold fw-bold">${p.nama}</h5>
              <p class="text-muted">Rp ${p.harga.toLocaleString()}</p>
              <button class="btn btn-danger mt-2" onclick="hapusFavorit(${p.id})">Hapus</button>
            </div>
          </div>
        </div>
      `;
    });
  }
}

function hapusFavorit(id) {
  let favorit = getData("favorit");
  favorit = favorit.filter(item => item.id !== id);
  saveData("favorit", favorit);
  alert("Mobil dihapus dari favorit!");
  location.reload();
}
