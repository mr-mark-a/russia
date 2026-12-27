const splash = document.getElementById('splash');
if (location.hash) {
  splash?.remove();
} else if (splash) {
  window.setTimeout(() => {
    splash.classList.add('fade');
    window.setTimeout(() => splash.remove(), 1400);
  }, 2000);
}