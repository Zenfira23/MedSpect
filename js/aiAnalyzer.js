// ═══ MedSpect AI Analyzer (OpenAI Integration) ═══
const AIAnalyzer = {
  API_KEY: '',

  getTopicStats(answers) {
    const topics = {};
    answers.forEach(a => {
      const cat = a.category;
      if (!topics[cat]) topics[cat] = { correct: 0, wrong: 0, total: 0, wrongQuestions: [] };
      topics[cat].total++;
      if (a.isCorrect) topics[cat].correct++;
      else { topics[cat].wrong++; topics[cat].wrongQuestions.push(a); }
    });
    return topics;
  },

  drawDonutChart(canvas, correct, total) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width = 180;
    const h = canvas.height = 180;
    const cx = w / 2, cy = h / 2, r = 65, lw = 16;
    const pct = total > 0 ? correct / total : 0;

    ctx.clearRect(0, 0, w, h);
    // Background arc
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(15,23,42,0.06)';
    ctx.lineWidth = lw;
    ctx.stroke();
    // Animated fill
    const endAngle = -Math.PI / 2 + (Math.PI * 2 * pct);
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, endAngle);
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#00b89f');
    grad.addColorStop(1, '#8b5cf6');
    ctx.strokeStyle = grad;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.stroke();
    // Center text
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 35px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(Math.round(pct * 100) + '%', cx, cy - 8);
    ctx.font = '400 12px Inter, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText(`${correct}/${total} doğru`, cx, cy + 18);
  },

  _roundRect(ctx, x, y, w, h, r) {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    if (w <= 0 || h <= 0) return;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  },

  drawBarChart(canvas, topicStats) {
    const ctx = canvas.getContext('2d');
    const entries = Object.entries(topicStats);
    const barH = 36, gap = 12, padL = 140, padR = 60;
    const h = entries.length * (barH + gap) + 20;
    const w = canvas.width = canvas.parentElement ? canvas.parentElement.clientWidth : 500;
    canvas.height = h;

    ctx.clearRect(0, 0, w, h);
    const maxW = w - padL - padR;

    entries.forEach(([key, data], i) => {
      const y = i * (barH + gap) + 10;
      const catLabel = CATEGORIES[key] ? CATEGORIES[key].az : key;
      const pct = data.total > 0 ? data.correct / data.total : 0;
      const catColor = CATEGORIES[key] ? CATEGORIES[key].color : '#00e5c7';

      // Label
      ctx.fillStyle = '#64748b';
      ctx.font = '500 13px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(catLabel, padL - 12, y + barH / 2);

      // Background bar
      ctx.fillStyle = 'rgba(15,23,42,0.06)';
      this._roundRect(ctx, padL, y, maxW, barH, 6);
      ctx.fill();

      // Fill bar
      const fillW = maxW * pct;
      if (fillW > 0) {
        ctx.fillStyle = catColor;
        ctx.globalAlpha = 0.85;
        this._roundRect(ctx, padL, y, fillW, barH, 6);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Percentage text
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 13px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(Math.round(pct * 100) + '%', padL + maxW + 10, y + barH / 2);
    });
  },

  async analyzeWithAI(answers, videoTitle) {
    const topicStats = this.getTopicStats(answers);
    const wrongAnswers = answers.filter(a => !a.isCorrect);
    const correctAnswers = answers.filter(a => a.isCorrect);

    // Build prompt
    const wrongDetails = wrongAnswers.map(a => {
      const cat = CATEGORIES[a.category] ? CATEGORIES[a.category].az : a.category;
      return `- Mövzu: ${cat}\n  Sual: ${a.question}\n  Verilən cavab: ${a.selectedAnswer}\n  Doğru cavab: ${a.correctAnswer}`;
    }).join('\n');

    const topicSummary = Object.entries(topicStats).map(([key, data]) => {
      const name = CATEGORIES[key] ? CATEGORIES[key].az : key;
      return `${name}: ${data.correct}/${data.total} doğru (${Math.round(data.correct/data.total*100)}%)`;
    }).join('\n');

    const prompt = `Sən tibb təhsili üzrə ekspert AI köməkçisisən. Tələbənin "${videoTitle}" cərrahi videosundakı quiz nəticələrini analiz et.

NƏTICƏLƏR:
- Ümumi: ${correctAnswers.length}/${answers.length} doğru (${Math.round(correctAnswers.length/answers.length*100)}%)

MÖVZU ÜZRƏ:
${topicSummary}

${wrongAnswers.length > 0 ? `SƏHV CAVABLAR:\n${wrongDetails}` : 'Bütün cavablar doğrudur!'}

Aşağıdakıları Azərbaycan dilində yaz:
1. Ümumi performans qiymətləndirməsi (2-3 cümlə)
2. Güclü tərəflər (hansı mövzularda yaxşıdır)
3. Zəif tərəflər və təkmilləşdirmə sahələri (əgər varsa)
4. Hər səhv cavab üçün niyə yanlışdır və nəyi öyrənmək lazımdır
5. Konkret tövsiyələr (nə oxumaq, nəyə fokuslanmaq)

Cavabını HTML formatında ver (h3, p, ul, li, strong tagları istifadə et). Əlavə izah etmə, sadəcə HTML content ver.`;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'Sən tibb təhsili üzrə ekspert AI köməkçisisən. Cavablarını Azərbaycan dilində və HTML formatında ver.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 2000,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('AI Analysis error:', error);
      return this.fallbackAnalysis(answers, topicStats, videoTitle);
    }
  },

  fallbackAnalysis(answers, topicStats, videoTitle) {
    const wrong = answers.filter(a => !a.isCorrect);
    const correct = answers.filter(a => a.isCorrect);
    const pct = Math.round((correct.length / answers.length) * 100);

    let html = `<h3>📊 Ümumi Qiymətləndirmə</h3>`;
    if (pct >= 80) html += `<p>Əla nəticə! ${videoTitle} mövzusunda güclü bilik nümayiş etdirdiniz. ${pct}% düzgün cavab əldə etdiniz.</p>`;
    else if (pct >= 60) html += `<p>Yaxşı nəticə. ${pct}% düzgün cavab verdiniz, lakin bəzi mövzularda təkmilləşmə lazımdır.</p>`;
    else html += `<p>${pct}% nəticə ilə bu mövzuda əlavə öyrənmə tövsiyə olunur. Aşağıdakı təhlili nəzərdən keçirin.</p>`;

    // Strong topics
    const strongTopics = Object.entries(topicStats).filter(([k, d]) => d.total > 0 && d.correct / d.total >= 0.7);
    if (strongTopics.length > 0) {
      html += `<h3>💪 Güclü Tərəflər</h3><ul>`;
      strongTopics.forEach(([key, data]) => {
        const name = CATEGORIES[key] ? CATEGORIES[key].az : key;
        html += `<li><strong>${name}:</strong> ${data.correct}/${data.total} doğru — Bu sahədə bilikləriniz möhkəmdir.</li>`;
      });
      html += `</ul>`;
    }

    // Weak topics
    const weakTopics = Object.entries(topicStats).filter(([k, d]) => d.wrong > 0);
    if (weakTopics.length > 0) {
      html += `<h3>⚠️ Təkmilləşmə Sahələri</h3><ul>`;
      weakTopics.forEach(([key, data]) => {
        const name = CATEGORIES[key] ? CATEGORIES[key].az : key;
        html += `<li><strong>${name}:</strong> ${data.wrong} yanlış cavab. Bu mövzunu yenidən nəzərdən keçirmək tövsiyə olunur.</li>`;
      });
      html += `</ul>`;
    }

    // Wrong answer details
    if (wrong.length > 0) {
      html += `<h3>📝 Səhv Cavabların Təhlili</h3>`;
      wrong.forEach(a => {
        html += `<p><strong>Sual:</strong> ${a.question}<br><strong>Sizin cavab:</strong> ${a.selectedAnswer}<br><strong>Doğru cavab:</strong> ${a.correctAnswer}<br><strong>Açıqlama:</strong> ${a.explanation}</p>`;
      });
    }

    html += `<h3>📚 Tövsiyələr</h3><ul>`;
    weakTopics.forEach(([key]) => {
      const name = CATEGORIES[key] ? CATEGORIES[key].az : key;
      html += `<li>${name} mövzusunu dərslikdən yenidən oxuyun və əlaqəli videoları izləyin.</li>`;
    });
    if (wrong.length === 0) html += `<li>Əla iş! Digər videoları da izləyərək biliyinizi möhkəmləndirin.</li>`;
    html += `</ul>`;

    return html;
  },

  async generateStudyPlan(allResults) {
    // Collect all wrong answers across all videos
    const allWrong = [];
    const allTopicStats = {};

    Object.entries(allResults).forEach(([videoId, result]) => {
      if (!result.answers) return;
      result.answers.forEach(a => {
        const cat = a.category;
        if (!allTopicStats[cat]) allTopicStats[cat] = { correct: 0, wrong: 0, total: 0 };
        allTopicStats[cat].total++;
        if (a.isCorrect) allTopicStats[cat].correct++;
        else { allTopicStats[cat].wrong++; allWrong.push(a); }
      });
    });

    const topicSummary = Object.entries(allTopicStats).map(([key, data]) => {
      const name = CATEGORIES[key] ? CATEGORIES[key].az : key;
      return `${name}: ${data.correct}/${data.total} doğru (${Math.round(data.correct/data.total*100)}%)`;
    }).join('\n');

    const prompt = `Sən tibb təhsili üzrə ekspert AI köməkçisisən. Tələbənin bütün quiz nəticələrinə əsasən 4 həftəlik fərdi study plan yarat.

MÖVZU ÜZRƏ NƏTİCƏLƏR:
${topicSummary}

Səhv sayı: ${allWrong.length}

Aşağıdakı formatda Azərbaycan dilində 4 həftəlik plan yarat. Hər həftə üçün:
- Fokus mövzusu (zəif mövzulara prioritet ver)
- 3-4 konkret fəaliyyət (oxumaq, video izləmək, quiz təkrarı, praktika)
- Tövsiyə olunan resurslar
- Gözlənilən vaxt

Cavabını JSON formatında ver:
[{"week":1,"title":"...","focus":"...","activities":["..."],"resources":["..."],"hours":5}]

Sadəcə JSON array ver, əlavə mətn yoxdur.`;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'Tibb təhsili ekspertisən. Cavabını sadəcə JSON formatında ver.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 1500,
          temperature: 0.7
        })
      });

      if (!response.ok) throw new Error(`API Error: ${response.status}`);
      const data = await response.json();
      let content = data.choices[0].message.content.trim();
      // Clean markdown code fences if present
      content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      return JSON.parse(content);
    } catch (error) {
      console.error('Study plan AI error:', error);
      return this.fallbackStudyPlan(allTopicStats);
    }
  },

  fallbackStudyPlan(topicStats) {
    const weak = Object.entries(topicStats)
      .filter(([k, d]) => d.wrong > 0)
      .sort((a, b) => (b[1].wrong / b[1].total) - (a[1].wrong / a[1].total));

    const plans = [
      { week: 1, title: 'Əsas Mövzuların Təkrarı', focus: weak[0] ? (CATEGORIES[weak[0][0]]?.az || weak[0][0]) : 'Anatomiya', activities: ['Dərslik oxumaq', 'Anatomik atlasdan təkrar', 'Video dərs izləmək', 'Qeydlər yazmaq'], resources: ['Netter Anatomiya Atlası', 'Schwartz Cərrahiyyə Dərsliyi'], hours: 6 },
      { week: 2, title: 'Cərrahi Texnika və Prosedurlar', focus: weak[1] ? (CATEGORIES[weak[1][0]]?.az || weak[1][0]) : 'Cərrahi Texnika', activities: ['Əməliyyat videolarını izləmək', 'Step-by-step prosedur təkrarı', 'Quiz təkrarı', 'Simulyator praktikası'], resources: ['Zollinger Cərrahi Atlas', 'YouTube cərrahi kanallar'], hours: 5 },
      { week: 3, title: 'Ağırlaşmalar və Farmakologiya', focus: 'Ağırlaşmalar & Farmakologiya', activities: ['Case study analizi', 'Dərman protokollarının öyrənilməsi', 'Ağırlaşma idarəetmə alqoritmləri', 'Flashcard hazırlamaq'], resources: ['Sabiston Textbook', 'UpToDate'], hours: 5 },
      { week: 4, title: 'Yekun Təkrar və Sınaq', focus: 'Bütün mövzular', activities: ['Bütün quizləri yenidən keçmək', 'Zəif mövzuları son dəfə təkrar', 'Mock test', 'Nəticələri müqayisə etmək'], resources: ['MedSpect quizləri', 'Əvvəlki qeydlər'], hours: 4 }
    ];
    return plans;
  }
};
