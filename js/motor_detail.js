// Interval servis standar
const INTERVAL = {
    oil: 4000,
    spark: 10000,
    brake: 15000,
    cvt: 8000
};

let CURRENT_USER = null;
let MOTOR_ID = null;
let motors = [];

window.onload = () => {
    CURRENT_USER = localStorage.getItem("mc_currentUser");
    MOTOR_ID = new URLSearchParams(location.search).get("id");

    if (!CURRENT_USER || MOTOR_ID === null) return;

    motors = JSON.parse(localStorage.getItem(`mc_${CURRENT_USER}_motors`) || "[]");

    const m = motors[MOTOR_ID];

    // Inject ke UI
    document.getElementById("mName").textContent = m.name;
    document.getElementById("mKmNow").textContent = m.currentKm;
    document.getElementById("mKmLast").textContent = m.lastServiceKm;
    document.getElementById("mDateLast").textContent = m.lastServiceDate;

    // Hitung rekomendasi
    loadRecommendations(m);
    loadEducation();
};

// Hitung rekomendasi servis
function loadRecommendations(m) {
    const diff = m.currentKm - m.lastServiceKm;
    let list = [];

    if (diff >= INTERVAL.oil) list.push("🛢️ Ganti Oli");
    if (diff >= INTERVAL.spark) list.push("⚡ Ganti Busi");
    if (diff >= INTERVAL.brake) list.push("🛑 Ganti Kampas Rem");
    if (diff >= INTERVAL.cvt) list.push("⚙️ Servis CVT / Kirian");

    if (list.length === 0) {
        document.getElementById("recommend").innerHTML =
            "<p>👍 Motor dalam kondisi baik. Tidak ada servis mendesak.</p>";
    } else {
        document.getElementById("recommend").innerHTML =
            `<ul>${list.map(i => `<li>${i}</li>`).join("")}</ul>`;
    }
}

// Edukasi otomatis
function loadEducation() {
    document.getElementById("edu").innerHTML = `
        <p>Perawatan motor sangat penting untuk menjaga keamanan, kenyamanan, dan umur mesin.</p>
        <ul>
            <li><b>Oli</b> menjaga suhu mesin tetap stabil. Ganti setiap 2000–4000 km.</li>
            <li><b>Busi</b> mempengaruhi starter dan pembakaran. Ganti setiap 10.000 km.</li>
            <li><b>Kampas rem</b> wajib dicek rutin agar pengereman optimal.</li>
            <li><b>CVT (Kirian)</b> mempengaruhi tarikan dan akselerasi. Servis setiap 8000–10000 km.</li>
            <li>Cek tekanan angin ban tiap minggu agar motor tidak goyang.</li>
        </ul>
    `;
}

// Tombol hapus motor
function deleteMotor() {
    if (!confirm("Yakin ingin menghapus motor ini?")) return;

    motors.splice(MOTOR_ID, 1);
    localStorage.setItem(`mc_${CURRENT_USER}_motors`, JSON.stringify(motors));

    alert("Motor berhasil dihapus.");
    location.href = "motor.html";
}
