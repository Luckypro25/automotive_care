function loadMotorSelect() {
    const select = document.getElementById("motor-select");
    const motors = Storage.getMotors();

    select.innerHTML = motors
        .map(m => `<option value="${m.id}">${m.name} - ${m.plate}</option>`)
        .join("");
}

function saveService() {
    const motorId = document.getElementById("motor-select").value;
    const km = document.getElementById("km-now").value;
    const type = document.getElementById("service-type").value;
    const date = document.getElementById("date").value;

    if (!km || !type || !date) return alert("Lengkapi semua!");

    const services = Storage.getServices();

    services.push({
        id: Date.now(),
        motorId,
        km: Number(km),
        type,
        date
    });

    Storage.saveServices(services);
    alert("Servis disimpan!");
}

loadMotorSelect();
