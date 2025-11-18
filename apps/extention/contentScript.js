// minimal security hooks
console.log('Proctor extension content script injected');

document.addEventListener('contextmenu', e => {
  e.preventDefault();
}, true);

document.addEventListener('copy', e => e.preventDefault(), true);
document.addEventListener('cut', e => e.preventDefault(), true);
document.addEventListener('paste', e => e.preventDefault(), true);

window.addEventListener('keydown', (e) => {
  // block F12, Ctrl+Shift+I, Ctrl+P, Ctrl+W
  if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') || (e.ctrlKey && e.key.toLowerCase()==='p') || (e.ctrlKey && e.key.toLowerCase()==='w')) {
    e.preventDefault();
    e.stopPropagation();
  }
}, true);

// Force fullscreen on load
function ensureFullscreen(){
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen) {
    el.requestFullscreen().catch(()=>{/* ignore errors */});
  }
}
ensureFullscreen();

// send heartbeat to backend every 5s
setInterval(()=> {
  fetch('http://localhost:4000/api/heartbeat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ts: Date.now(), url: location.href })
  }).catch(()=>{});
}, 5000);
