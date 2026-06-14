// ═══ MedSpect App Utilities ═══
const App = {
  RESULTS_KEY: 'medspect_results',
  PLAN_KEY: 'medspect_plan',

  saveResults(videoId, results) {
    const all = this.getAllResults();
    all[videoId] = { ...results, completedAt: new Date().toISOString() };
    localStorage.setItem(this.RESULTS_KEY, JSON.stringify(all));
  },

  getResults(videoId) {
    return this.getAllResults()[videoId] || null;
  },

  getAllResults() {
    return JSON.parse(localStorage.getItem(this.RESULTS_KEY) || '{}');
  },

  savePlan(plan) {
    localStorage.setItem(this.PLAN_KEY, JSON.stringify(plan));
  },

  getPlan() {
    return JSON.parse(localStorage.getItem(this.PLAN_KEY) || 'null');
  },

  getOverallStats() {
    const all = this.getAllResults();
    const videoIds = Object.keys(all);
    if (videoIds.length === 0) return { watched: 0, totalCorrect: 0, totalQuestions: 0, percent: 0 };
    let totalCorrect = 0, totalQuestions = 0;
    videoIds.forEach(id => {
      const r = all[id];
      if (r && r.answers) {
        r.answers.forEach(a => { totalQuestions++; if (a.isCorrect) totalCorrect++; });
      }
    });
    return {
      watched: videoIds.length,
      totalCorrect,
      totalQuestions,
      percent: totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0
    };
  },

  initSidebar(activePage) {
    const user = Auth.getSession();
    if (!user) return;
    const avatar = document.querySelector('.user-avatar');
    const nameEl = document.querySelector('.user-info .name');
    const roleEl = document.querySelector('.user-info .role');
    if (avatar) avatar.textContent = user.name.charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = user.name;
    if (roleEl) roleEl.textContent = user.role || 'Tibb Tələbəsi';

    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.page === activePage) item.classList.add('active');
    });

    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => Auth.logout());

    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (menuToggle && sidebar) {
      menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
      document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
          sidebar.classList.remove('open');
        }
      });
    }
  }
};
