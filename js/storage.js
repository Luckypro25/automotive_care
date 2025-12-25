// Storage.js - simple multi-user localStorage wrapper
const Storage = {
  // Helper untuk baca/tulis semua data user (services)
  _key_all: 'mc_all_users',
  _readAll: function() {
    return JSON.parse(localStorage.getItem(this._key_all) || '{}');
  },
  _writeAll: function(all) {
    localStorage.setItem(this._key_all, JSON.stringify(all));
  },
  _key_users: 'mc_users',
  _key_current: 'mc_currentUser',

  // Users object shape:
  // { username: { motors: [], services: [] } }
  // User ops compatible with dashboard
  createUser(username) {
    let users = JSON.parse(localStorage.getItem(this._key_users) || '[]');
    if (!users.includes(username)) {
      users.push(username);
      localStorage.setItem(this._key_users, JSON.stringify(users));
    }
    if (!localStorage.getItem(`mc_${username}_motors`)) {
      localStorage.setItem(`mc_${username}_motors`, '[]');
    }
  },

  listUsers() {
    return JSON.parse(localStorage.getItem(this._key_users) || '[]');
  },

  setCurrentUser(username) {
    localStorage.setItem(this._key_current, username);
  },

  getCurrentUser() {
    return localStorage.getItem(this._key_current) || null;
  },

  logout() {
    localStorage.removeItem(this._key_current);
  },

  // Motor ops compatible with dashboard
  getUserMotors(username) {
    return JSON.parse(localStorage.getItem(`mc_${username}_motors`) || '[]');
  },

  saveUserMotors(username, motors) {
    localStorage.setItem(`mc_${username}_motors`, JSON.stringify(motors));
  },

  addMotor(username, motor) {
    const motors = this.getUserMotors(username);
    motors.push(motor);
    this.saveUserMotors(username, motors);
  },

  updateMotorLastService(username, motorId, km, date) {
    const motors = this.getUserMotors(username).map(m => {
      if (m.id === motorId) {
        m.km_last_service = km;
        m.date_last_service = date;
      }
      return m;
    });
    this.saveUserMotors(username, motors);
  },

  // Services ops
  getUserServices(username) {
    const all = this._readAll();
    return (all[username] && all[username].services) ? all[username].services : [];
  },

  saveUserServices(username, services) {
    const all = this._readAll();
    if (!all[username]) all[username] = { motors: [], services: [] };
    all[username].services = services;
    this._writeAll(all);
  },

  addService(username, service) {
    const services = this.getUserServices(username);
    services.push(service);
    this.saveUserServices(username, services);
  },


  deleteMotor(username, motorId) {
    // Hapus motor dari daftar motor user
    const motors = this.getUserMotors(username).filter(m => m.id !== motorId);
    this.saveUserMotors(username, motors);
  },

  deleteServicesByMotor(username, motorId) {
    // Hapus semua service yang terkait dengan motorId
    const services = this.getUserServices(username).filter(s => s.motor_id !== motorId);
    this.saveUserServices(username, services);
  },

  deleteService(username, serviceId) {
    let services = this.getUserServices(username).filter(s => s.id !== serviceId);
    this.saveUserServices(username, services);
  }

};
