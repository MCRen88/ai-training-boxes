
function copyText(text, btn) {
  const done = () => { const old = btn.textContent; btn.textContent = '✓ Скопійовано'; btn.classList.add('done');
    setTimeout(() => { btn.textContent = old; btn.classList.remove('done'); }, 1600); };
  if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, () => fallback()); }
  else fallback();
  function fallback() { const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } finally { t.remove(); } }
}
document.querySelectorAll('.code').forEach((box) => {
  const b = document.createElement('button'); b.className = 'btn copy'; b.type = 'button'; b.textContent = '⧉ Копіювати';
  b.addEventListener('click', () => copyText(box.querySelector('code').textContent.replace(/\n$/, ''), b)); box.appendChild(b);
});
const all = document.getElementById('copyAll');
if (all) all.addEventListener('click', () => copyText(document.getElementById('raw').value, all));
