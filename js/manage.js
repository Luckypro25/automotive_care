(function () {
  // Simple manage page script that works with the global Storage object
  const username = Storage.getCurrentUser() || 'default_user';
  Storage.createUser(username);

  const motorNameEl = document.getElementById('motorName');
  const motorKmEl = document.getElementById('motorKM');
  const btnAdd = document.getElementById('btnAddMotor');
  const motorList = document.getElementById('motorList');

  function uuid() {
    return 'm-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
  }

  function render() {
    const motors = Storage.getUserMotors(username) || [];
    motorList.innerHTML = '';
    if (!motors.length) {
      motorList.innerHTML = '<p class="empty">Belum ada motor. Tambahkan motor baru di atas.</p>';
      return;
    }

    motors.forEach((m) => {
      const card = document.createElement('div');
      card.className = 'motor-card';
      card.innerHTML = `
        <div class="flex-between">
          <div>
            <h3>${m.name}</h3>
            <p class="muted">Tahun ${m.year || '-'}</p>
          </div>
          <span class="pill">KM ${m.km_last_service ?? '-'}</span>
        </div>
        <div style="margin-top:8px; display:flex; gap:8px; align-items:center;">
          <button class="btn-delete" data-id="${m.id}">Hapus</button>
          <a href="motor.html?id=${m.id}" class="muted">Lihat detail</a>
        </div>
      `;
      motorList.appendChild(card);
    });

    // attach delete handlers
    motorList.querySelectorAll('.btn-delete').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.id;
        if (!id) return;
        if (confirm('Hapus motor ini?')) {
          const remaining = Storage.getUserMotors(username).filter((x) => x.id !== id);
          Storage.saveUserMotors(username, remaining);
          render();
        }
      });
    });
  }

  btnAdd.addEventListener('click', () => {
    const name = motorNameEl.value.trim();
    const km = Number(motorKmEl.value) || 0;
    if (!name) {
      alert('Isi nama motor terlebih dahulu');
      return;
    }
    const motor = {
      id: uuid(),
      name,
      year: new Date().getFullYear(),
      km_last_service: km,
      date_last_service: null
    };
    Storage.addMotor(username, motor);
    motorNameEl.value = '';
    motorKmEl.value = '';
    render();
  });

  // initial render
  render();
})();