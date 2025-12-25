// motor.js — logika kelola motor

document.addEventListener("DOMContentLoaded", () => {
    loadMotorList();
});

function addMotor() {
    const user = Storage.getCurrentUser();
    if (!user) return alert("Silakan login dulu!");

    const name = document.getElementById("motor-name").value.trim();
    const year = document.getElementById("motor-year").value.trim();
    const km = Number(document.getElementById("motor-km").value);
    const date = document.getElementById("motor-date").value;

    if (!name || !km || !date) {
        alert("Nama, KM, dan Tanggal wajib diisi");
        return;
    }

    const newMotor = {
        id: "m_" + Date.now(),
        name,
        year,
        km_last_service: km,
        date_last_service: date
    };

    Storage.addMotor(user, newMotor);

    clearForm();
    loadMotorList();
}

function clearForm() {
    document.getElementById("motor-name").value = "";
    document.getElementById("motor-year").value = "";
    document.getElementById("motor-km").value = "";
    document.getElementById("motor-date").value = "";
}

function loadMotorList() {
    const user = Storage.getCurrentUser();
    const list = document.getElementById("motor-list");

    if (!user) {
        list.innerHTML = "<li class='empty'>Silakan login.</li>";
        return;
    }

    const motors = Storage.getUserMotors(user);

    if (!motors.length) {
        list.innerHTML = "<li class='empty'>Belum ada motor tersimpan.</li>";
        return;
    }

    list.innerHTML = motors
        .map(m => `
        <li class="card list-item">

            <div>
                <strong>${m.name}</strong><br>
                <span class="muted">
                  ${m.year || "Tanpa tahun"} · Servis terakhir ${m.km_last_service} km
                </span>
            </div>

            <div style="display:flex;gap:6px">
                <a href="motor_detail.html?id=${m.id}">
                  <button>Detail</button>
                </a>

                <button class="danger" onclick="deleteMotor('${m.id}')">Hapus</button>
            </div>

        </li>
        `)
        .join("");
}

function deleteMotor(id) {
    const user = Storage.getCurrentUser();
    if (!user) return alert("Silakan login dulu");

    if (!confirm("Yakin ingin menghapus motor ini? Semua riwayat servis juga akan dihapus.")) return;

    Storage.deleteMotor(user, id);

    // hapus juga semua riwayat servis terkait motor ini
    Storage.deleteServicesByMotor(user, id);

    loadMotorList();
}
