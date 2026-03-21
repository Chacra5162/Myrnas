export function initAnnouncement() {
  const bar = document.getElementById('announcementBar');
  const closeBtn = document.getElementById('announcementClose');
  if (!bar || !closeBtn) return;

  if (sessionStorage.getItem('myrnas_announce_dismissed')) {
    bar.hidden = true;
    document.body.classList.remove('has-announcement');
    return;
  }

  closeBtn.addEventListener('click', () => {
    bar.hidden = true;
    document.body.classList.remove('has-announcement');
    sessionStorage.setItem('myrnas_announce_dismissed', '1');
  });
}
