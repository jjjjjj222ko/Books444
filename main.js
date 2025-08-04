let shareCount = parseInt(localStorage.getItem("shareCount")) || 0;

const progressBar = document.getElementById("progressBar");
const shareStatus = document.getElementById("shareStatus");
const subjectsSection = document.getElementById("subjectsSection");

function updateProgress() {
  const percent = (shareCount / 10) * 100;
  progressBar.style.width = percent + "%";
  shareStatus.textContent = `${shareCount} of 10 shares`;

  if (shareCount >= 10) {
    subjectsSection.classList.remove("hidden");
    shareStatus.textContent = "✅ Unlocked! Subjects now available";
    document.querySelector(".locked-note").style.display = "none";
  }
}

function shareNow() {
  // Create WhatsApp share message
  const text = encodeURIComponent(
    "🔥 Access free textbooks and school projects from OFFICIAL PROJECTS HELPERS!\nJoin the WhatsApp Channel now: https://whatsapp.com/channel/0029Vb5xkBR4inojmTL7FZ3p"
  );
  const url = `https://wa.me/?text=${text}`;
  window.open(url, "_blank");

  // After short delay, simulate user returning and update progress
  setTimeout(() => {
    shareCount++;
    if (shareCount > 10) shareCount = 10;
    localStorage.setItem("shareCount", shareCount);
    updateProgress();
  }, 2000);
}

window.onload = updateProgress;