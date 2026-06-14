// ═══ MedSpect Video Player ═══
(function() {
  const user = Auth.requireAuth();
  if (!user) return;
  App.initSidebar('');

  const params = new URLSearchParams(window.location.search);
  const videoId = params.get('id');
  const videoData = VIDEOS.find(v => v.id === videoId);

  if (!videoData) {
    document.getElementById('video-title').textContent = 'Video tapılmadı';
    return;
  }

  document.title = `MedSpect — ${videoData.title}`;
  document.getElementById('video-title').textContent = videoData.title;
  document.getElementById('video-desc').textContent = videoData.description;

  const quizzes = videoData.quizzes;
  const totalCount = quizzes.length;
  let currentQuizIndex = 0;
  let demoTimer = null;
  let demoTime = 0;

  document.getElementById('quiz-total-count').textContent = totalCount;

  // Build quiz list sidebar
  const quizList = document.getElementById('quiz-list');
  quizzes.forEach((q, i) => {
    const cat = CATEGORIES[q.category] || { az: q.category };
    const item = document.createElement('div');
    item.className = 'quiz-list-item upcoming';
    item.id = `qlist-${i}`;
    item.innerHTML = `<span class="quiz-dot"></span><span>Sual ${i + 1} — ${cat.az}</span>`;
    quizList.appendChild(item);
  });

  // Init quiz engine
  const overlay = document.getElementById('quiz-overlay');
  QuizEngine.init(overlay, () => {
    // After quiz answered — update sidebar
    updateQuizList();
    if (currentQuizIndex < totalCount) {
      resumeDemo();
    } else {
      showFinish();
    }
  });

  function updateQuizList() {
    const answers = QuizEngine.getAnswers();
    document.getElementById('quiz-done-count').textContent = answers.length;
    const pct = Math.round((answers.length / totalCount) * 100);
    document.getElementById('quiz-progress-bar').style.width = pct + '%';

    answers.forEach((a, i) => {
      const item = document.getElementById(`qlist-${i}`);
      if (item) {
        item.className = 'quiz-list-item ' + (a.isCorrect ? 'correct' : 'wrong');
      }
    });

    // Mark next as active
    if (currentQuizIndex < totalCount) {
      const next = document.getElementById(`qlist-${currentQuizIndex}`);
      if (next) next.className = 'quiz-list-item active';
    }
  }

  function showFinish() {
    // Save results
    App.saveResults(videoId, {
      videoTitle: videoData.title,
      answers: QuizEngine.getAnswers(),
      score: QuizEngine.getScore()
    });
    document.getElementById('finish-section').style.display = 'block';
    document.getElementById('finish-btn').addEventListener('click', () => {
      window.location.href = `results.html?id=${videoId}`;
    });
  }

  // ── Demo simulation (no real video needed) ──
  const startBtn = document.getElementById('start-demo-btn');
  const playBtn = document.getElementById('play-btn');
  const progressFill = document.getElementById('progress-fill');
  const timeDisplay = document.getElementById('time-display');

  function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }

  // Total demo duration = last quiz timestamp + 20
  const totalDemoDuration = quizzes.length > 0 ? quizzes[quizzes.length - 1].timestamp + 20 : 60;

  function startDemo() {
    startBtn.textContent = '⏸ Pauza';
    startBtn.onclick = pauseDemo;
    playBtn.textContent = '⏸';
    currentQuizIndex = 0;
    demoTime = 0;
    QuizEngine.answers = [];
    // Reset quiz list
    quizzes.forEach((q, i) => {
      const item = document.getElementById(`qlist-${i}`);
      if (item) item.className = 'quiz-list-item upcoming';
    });
    document.getElementById('quiz-done-count').textContent = '0';
    document.getElementById('quiz-progress-bar').style.width = '0%';
    document.getElementById('finish-section').style.display = 'none';
    updateQuizList();
    resumeDemo();
  }

  function resumeDemo() {
    startBtn.textContent = '⏸ Pauza';
    startBtn.onclick = pauseDemo;
    playBtn.textContent = '⏸';
    demoTimer = setInterval(() => {
      demoTime += 0.5;
      const pct = Math.min((demoTime / totalDemoDuration) * 100, 100);
      progressFill.style.width = pct + '%';
      timeDisplay.textContent = `${formatTime(demoTime)} / ${formatTime(totalDemoDuration)}`;

      // Check if we hit a quiz timestamp
      if (currentQuizIndex < totalCount && demoTime >= quizzes[currentQuizIndex].timestamp) {
        pauseDemo();
        QuizEngine.showQuiz(quizzes[currentQuizIndex]);
        currentQuizIndex++;
      }

      if (demoTime >= totalDemoDuration && currentQuizIndex >= totalCount) {
        pauseDemo();
        showFinish();
      }
    }, 500);
  }

  function pauseDemo() {
    clearInterval(demoTimer);
    startBtn.textContent = '▶ Davam et';
    startBtn.onclick = resumeDemo;
    playBtn.textContent = '▶';
  }

  startBtn.addEventListener('click', startDemo);
  playBtn.addEventListener('click', () => {
    if (demoTimer) pauseDemo();
    else if (demoTime > 0) resumeDemo();
    else startDemo();
  });

  // Click on progress bar to seek
  document.getElementById('progress-track').addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    demoTime = pct * totalDemoDuration;
  });
})();
