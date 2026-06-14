// ═══ MedSpect Auth System ═══
const Auth = {
  USERS_KEY: 'medspect_users',
  SESSION_KEY: 'medspect_session',

  getUsers() {
    return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  register(name, email, password, role) {
    const users = this.getUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Bu email artıq qeydiyyatdan keçib.' };
    }
    if (password.length < 4) {
      return { success: false, message: 'Şifrə ən azı 4 simvol olmalıdır.' };
    }
    const user = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      role: role || 'Tibb Tələbəsi',
      createdAt: new Date().toISOString()
    };
    users.push(user);
    this.saveUsers(users);
    this.setSession(user);
    return { success: true, user };
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email.trim().toLowerCase() && u.password === password);
    if (!user) {
      return { success: false, message: 'Email və ya şifrə yanlışdır.' };
    }
    this.setSession(user);
    return { success: true, user };
  },

  setSession(user) {
    const session = { id: user.id, name: user.name, email: user.email, role: user.role };
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
  },

  getSession() {
    const data = localStorage.getItem(this.SESSION_KEY);
    return data ? JSON.parse(data) : null;
  },

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    window.location.href = 'login.html';
  },

  requireAuth() {
    if (!this.getSession()) {
      window.location.href = 'login.html';
      return null;
    }
    return this.getSession();
  }
};
