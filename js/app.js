// ========== LOAD USERS DAN AUTO REFRESH UI ==========
window.onload = () => {
    loadUserList();
    refreshDashboard();
};

// ========== LOGIN SEDERHANA ==========
function doLogin() {
    const username = document.getElementById("username").value.trim();
    if (username === "") return alert("Username tidak boleh kosong.");

    localStorage.setItem("mc_currentUser", username);

    let users = JSON.parse(localStorage.getItem("mc_users") || "[]");
    if (!users.includes(username)) {
        users.push(username);
        localStorage.setItem("mc_users", JSON.stringify(users));
    }

    refreshDashboard();
}

// ========== LOGOUT ==========
document.getElementById("btn-logout").addEventListener("click", () => {
    localStorage.removeItem("mc_currentUser");
    refreshDashboard();
});

// ========== LOAD DROPDOWN USER ==========
function loadUserList() {
    let users = JSON.parse(localStorage.getItem("mc_users") || "[]");
    let select = document.getElementById("user-list");

    select.innerHTML = "";
    select.innerHTML = `<option value="">--pilih user--</option>`;

    users.forEach((u) => {
        let o = document.createElement("option");
        o.value = u;
        o.textContent = u;
        select.appendChild(o);
    });

    select.onchange = () => {
        if (select.value !== "") {
            localStorage.setItem("mc_currentUser", select.value);
            refreshDashboard();
        }
    };
}

// ========== UPDATE UI ==========
function refreshDashboard() {
    const user = localStorage.getItem("mc_currentUser");
    const greet = document.getElementById("user-greeting");
    const logoutBtn = document.getElementById("btn-logout");

    if (!user) {
        greet.textContent = "Silakan login";
        logoutBtn.style.display = "none";

        document.getElementById("summaryArea").innerHTML = "Silakan login.";
        document.getElementById("alertsArea").innerHTML = "-";
        return;
    }

    greet.textContent = `Halo, ${user}!`;
    logoutBtn.style.display = "inline-block";

    loadSummary(user);
    loadAlerts(user);
}

// ========== RINGKASAN MOTOR ==========
function loadSummary(user) {
    let motors = JSON.parse(localStorage.getItem(`mc_${user}_motors`) || "[]");

    if (motors.length === 0) {
        document.getElementById("summaryArea").innerHTML = "Belum ada motor.";
        return;
    }

    let html = "";
    motors.forEach(m => {
        html += `
        <div class="motor-summary">
            <strong>${m.name}</strong><br>
            KM terakhir servis: ${m.km_last_service ?? '-'} km <br>
            Tanggal servis terakhir: ${m.date_last_service ?? '-'}
        </div>
        <hr>`;
    });

    document.getElementById("summaryArea").innerHTML = html;
}

// ========== LOAD ALERTS ==========
// interval standar
const INTERVAL = {
    oil: 4000,
    spark: 10000,
    brake: 15000,
    cvt: 8000
};

function loadAlerts(user) {
    let motors = JSON.parse(localStorage.getItem(`mc_${user}_motors`) || "[]");
    let area = document.getElementById("alertsArea");

    if (motors.length === 0) {
        area.innerHTML = "-";
        return;
    }

    let html = "";

    motors.forEach(m => {
        let overdue = [];

        const diff = m.currentKm - m.lastServiceKm;

        if (diff >= INTERVAL.oil) overdue.push("Ganti Oli");
        if (diff >= INTERVAL.spark) overdue.push("Ganti Busi");
        if (diff >= INTERVAL.brake) overdue.push("Ganti Kampas Rem");
        if (diff >= INTERVAL.cvt) overdue.push("Servis CVT / Kirian");

        html += `
        <div class="card">
            <h4>${m.name}</h4>
            ${overdue.length === 0 ? 
                "<p class='muted'>Tidak ada servis mendesak.</p>" :
                `<ul>${overdue.map(o => `<li>${o}</li>`).join("")}</ul>`}
        </div>`;
    });

    area.innerHTML = html;
}
