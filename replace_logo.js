const fs = require('fs');
const files = ['index.html', 'login.html', 'dashboard.html', 'video.html', 'study-plan.html', 'results.html'];

files.forEach(f => {
  if(fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    content = content.replace(/<h1><span class="text-white">Med<\/span><span class="text-cyan">Spect<\/span><\/h1>/g, '<img src="img/logo.jpg" alt="MedSpect Logo" class="brand-logo">');
    content = content.replace(/<h2><span class="text-white">Med<\/span><span class="text-cyan">Spect<\/span><\/h2>/g, '<img src="img/logo.jpg" alt="MedSpect Logo" class="brand-logo">');
    fs.writeFileSync(f, content, 'utf8');
  }
});
console.log('Done');
