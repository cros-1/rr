
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.style.display = 'none', 1200);

  const ads = [{text: 'إعلان تجريبي - تم افتتاح البوابة الجديدة!'}];
  const honor = [{name: 'فريق ألف', center: 'مركز العليا'}];

  if (ads.length) {
    const adsSec = document.getElementById('ads');
    adsSec.classList.remove('hidden');
    document.getElementById('adsList').innerHTML = ads.map(a => `<p>${a.text}</p>`).join('');
  }
  if (honor.length) {
    const honSec = document.getElementById('honor');
    honSec.classList.remove('hidden');
    document.getElementById('honorList').innerHTML = honor.map(h => `<div>🏅 ${h.name} - ${h.center}</div>`).join('');
  }

  const themeBtn = document.getElementById('themeBtn');
  themeBtn.onclick = () => {
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'light');
  };
});
