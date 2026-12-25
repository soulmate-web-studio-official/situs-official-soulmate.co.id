// Data Harga Sesuai Katalog Soulmate Web Studio
const pricingData = {
    lp: {
        name: "Landing Page UMKM & Custom Link Bio Modern",
        prices: {
            Basic: "Rp 150.000",
            Standar: "Rp 350.000",
            Premium: "Rp 650.000"
        }
    },
    convert: {
        name: "Convert Desain Canva / Figma ke Kode HTML & CSS",
        prices: {
            Basic: "Rp 150.000",
            Standar: "Rp 300.000",
            Premium: "Rp 550.000"
        }
    },
    video: {
        name: "Custom Link Bio Modern & Background Video",
        prices: {
            Basic: "Rp 150.000",
            Standar: "Rp 250.000",
            Premium: "Rp 400.000"
        }
    }
};

// Nomor WhatsApp Soulmate Web Studio
const STUDIO_WA = "6285668186255";

// Fungsi Menghitung Total & Memperbarui Tombol WhatsApp Otomatis
function calculateTotal() {
    const serviceKey = document.getElementById("calc-service").value;
    const tierKey = document.getElementById("calc-tier").value;
    const priceDisplay = document.getElementById("display-price");
    const waButton = document.getElementById("order-wa-btn");

    const selectedService = pricingData[serviceKey];
    const finalPrice = selectedService.prices[tierKey];

    // Tampilkan harga baru
    priceDisplay.textContent = finalPrice;

    // Susun pesan otomatis menuju WhatsApp
    const message = `Halo Soulmate Web Studio! Saya tertarik memesan:\n• Layanan: ${selectedService.name}\n• Paket: ${tierKey}\n• Estimasi Harga: ${finalPrice}\n\nBoleh diskusi lebih lanjut kak?`;
    waButton.href = `https://wa.me/6285668186255?text=${encodeURIComponent(message)}`;
}

// Fungsi Saat Tombol "Pilih Layanan Ini" di Katalog Diklik
function selectService(serviceKey, tierKey) {
    document.getElementById("calc-service").value = serviceKey;
    document.getElementById("calc-tier").value = tierKey;
    calculateTotal();

    // Gulir halus menuju bagian Kalkulator Simulasi Harga
    const calcSection = document.getElementById("kalkulator-section");
    if (calcSection) {
        calcSection.scrollIntoView({ behavior: "smooth" });
    }
}

// Jalankan perhitungan pertama kali saat halaman dimuat
document.addEventListener("DOMContentLoaded", calculateTotal);