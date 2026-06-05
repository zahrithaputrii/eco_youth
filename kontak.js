document.getElementById("formKontak").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();
    const statusBox = document.getElementById("pesanStatus");

    if (nama === "" || email === "" || pesan === "") {
        statusBox.style.color = "#e53e3e";
        statusBox.textContent = "Semua kolom wajib diisi.";
    } else {
        alert("Pesan Anda telah berhasil dikirim.\nTerima kasih telah menghubungi Eco Youth!");
        document.getElementById("formKontak").reset();
        statusBox.textContent = "";
    }
});