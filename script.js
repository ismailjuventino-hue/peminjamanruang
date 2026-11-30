
const loginForm = document.getElementById("loginForm");
const bookingForm = document.getElementById("bookingForm");

const loginSection = document.getElementById("loginSection");
const appSection = document.getElementById("appSection");

const namaLogin = document.getElementById("namaLogin");
const namaUser = document.getElementById("namaUser");

const pesan = document.getElementById("pesan");
const daftarBooking = document.getElementById("daftarBooking");

let bookings = JSON.parse(
    localStorage.getItem("bookings") || "[]"
);

// Login demo
loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = namaLogin.value.trim();

    if (!nama) return;

    namaUser.textContent = nama;
    document.getElementById("nama").value = nama;

    loginSection.hidden = true;
    appSection.hidden = false;

    tampilkanBooking();
});

// Logout
document.getElementById("logoutBtn")
.addEventListener("click", function() {
    appSection.hidden = true;
    loginSection.hidden = false;
    loginForm.reset();
});

// Menampilkan daftar peminjaman
function tampilkanBooking() {
    daftarBooking.innerHTML = "";

    if (bookings.length === 0) {
        daftarBooking.textContent = "Belum ada peminjaman.";
        return;
    }

    bookings.forEach(function(item) {
        const div = document.createElement("div");
        div.className = "booking-item";

        const detail = document.createElement("p");
        detail.textContent =
            item.nama + " - " + item.ruangan +
            " | " + item.tanggal +
            " | " + item.mulai + " - " + item.selesai;

        div.appendChild(detail);
        daftarBooking.appendChild(div);
    });
}

// Proses peminjaman
bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const ruangan = document.getElementById("ruangan").value;
    const tanggal = document.getElementById("tanggal").value;
    const mulai = document.getElementById("mulai").value;
    const selesai = document.getElementById("selesai").value;

    if (!nama || !ruangan || !tanggal || !mulai || !selesai) {
        tampilkanPesan("Semua data harus diisi!", false);
        return;
    }

    if (tanggal < tanggalHariIni()) {
        tampilkanPesan("Tanggal tidak boleh di masa lalu!", false);
        return;
    }

    if (selesai <= mulai) {
        tampilkanPesan("Jam selesai harus setelah jam mulai!", false);
        return;
    }

    // Validasi jadwal bentrok
    const bentrok = bookings.some(function(item) {
        return item.ruangan === ruangan &&
            item.tanggal === tanggal &&
            mulai < item.selesai &&
            selesai > item.mulai;
    });

    if (bentrok) {
        tampilkanPesan(
            "Ruangan sudah dipesan pada jam tersebut!",
            false
        );
        return;
    }

    const bookingBaru = {
        nama,
        ruangan,
        tanggal,
        mulai,
        selesai
    };

    bookings.push(bookingBaru);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    tampilkanPesan(
        "Peminjaman berhasil diajukan!",
        true
    );

    bookingForm.reset();
    document.getElementById("nama").value = nama;

    tampilkanBooking();
});

// Tanggal hari ini
function tanggalHariIni() {
    const sekarang = new Date();
    const offset = sekarang.getTimezoneOffset();

    return new Date(
        sekarang.getTime() - offset * 60000
    ).toISOString().split("T")[0];
}

// Notifikasi
function tampilkanPesan(teks, berhasil) {
    pesan.textContent = teks;
    pesan.className = berhasil ? "success" : "error";
}

document.getElementById("tanggal").min = tanggalHariIni();
