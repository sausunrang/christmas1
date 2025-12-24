// ---- INTRO FLOW ----
function initIntro() {
  const overlay = document.getElementById("introOverlay");
  const mainPage = document.getElementById("mainPage");
  if (!overlay || !mainPage) return;

  const videoStage = document.getElementById("introVideoStage");
  const scriptStage = document.getElementById("introScriptStage");
  const video = document.getElementById("introVideo");
  const enterBtn = document.getElementById("enterSiteBtn");
  const scriptLines = document.querySelectorAll(".script-line");

  // Reset trạng thái mỗi lần F5
  overlay.style.display = "flex";
  overlay.style.opacity = "1";
  overlay.style.pointerEvents = "auto";
  mainPage.classList.add("app-hidden");

  if (videoStage) videoStage.classList.add("active");
  if (scriptStage) scriptStage.classList.remove("active");

  scriptLines.forEach((line) => line.classList.remove("show"));
  if (enterBtn) {
    enterBtn.classList.remove("intro-btn-show");
    enterBtn.classList.add("intro-btn-hidden");
  }

  function showScriptStage() {
    // Chuyển sang màn script nhưng vẫn trong overlay
    if (video && !video.paused) {
      try {
        video.pause();
      } catch (e) {}
    }
    if (videoStage) videoStage.classList.remove("active");
    if (scriptStage) scriptStage.classList.add("active");

    // Chữ chạy từng dòng
    scriptLines.forEach((line, idx) => {
      setTimeout(() => {
        line.classList.add("show");
      }, idx * 1200);
    });

    // Sau khi xong chữ -> hiện nút vào trang
    const totalTime = scriptLines.length * 1200 + 500;
    setTimeout(() => {
      if (enterBtn) {
        enterBtn.classList.remove("intro-btn-hidden");
        enterBtn.classList.add("intro-btn-show");
      }
    }, totalTime);
  }

  function enterSite() {
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";
    setTimeout(() => {
      overlay.style.display = "none";
    }, 500);

    mainPage.classList.remove("app-hidden");
  }

  // Xử lý video intro
  if (video) {
    // Luôn về 0 khi load
    video.currentTime = 0;
    if (videoStage) videoStage.classList.add("active");

    // Khi metadata xong vẫn đảm bảo về 0
    video.addEventListener("loadedmetadata", () => {
      video.currentTime = 0;
    });

    // Khi xem hết intro -> bắt đầu script
    video.addEventListener("ended", () => {
      showScriptStage();
    });

    // Nếu vì lý do gì autoplay bị chặn (sau 2s mà vẫn đứng yên) -> chuyển sang script
    setTimeout(() => {
      try {
        if ((video.paused || video.readyState === 0) && video.currentTime === 0) {
          console.warn("Autoplay intro bị chặn, chuyển sang script.");
          showScriptStage();
        }
      } catch (e) {
        showScriptStage();
      }
    }, 2000);
  } else {
    // Không có video -> chạy thẳng script
    showScriptStage();
  }

  // Nút "Bước vào đêm Giáng sinh"
  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      enterSite();
    });
  }
}

// ---- SNOW ----
function createSnow() {
  const snowContainer = document.querySelector(".snow");
  if (!snowContainer) return;

  const flakesCount = 80;
  const symbols = ["❄", "✼", "✻", "✼", "❅", "❆"];

  for (let i = 0; i < flakesCount; i++) {
    const span = document.createElement("span");
    span.className = "snowflake";
    span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.fontSize = 0.6 + Math.random() * 0.9 + "rem";
    span.style.animationDuration = 6 + Math.random() * 7 + "s";
    span.style.animationDelay = Math.random() * 6 + "s";
    snowContainer.appendChild(span);
  }
}

// ---- LETTER MODAL ----
function initLetterModal() {
  const letterCard = document.getElementById("letterCard");
  const modal = document.getElementById("letterModal");
  const closeBtn = document.getElementById("closeLetterBtn");

  if (!letterCard || !modal || !closeBtn) return;

  function openModal() {
    letterCard.classList.add("open");
    modal.classList.add("show");
  }

  function closeModal() {
    letterCard.classList.remove("open");
    modal.classList.remove("show");
  }

  letterCard.addEventListener("click", (e) => {
    const envelope = e.target.closest(".envelope") || e.currentTarget;
    if (envelope) {
      openModal();
    }
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });
}

// ---- GIFT BOX + VIDEO POPUP ----
function initGiftBox() {
  const gift = document.getElementById("giftBox");
  const videoModal = document.getElementById("giftVideoModal");
  const closeBtn = document.getElementById("closeGiftVideoBtn");
  const video = document.getElementById("giftVideo");

  if (!gift || !videoModal || !closeBtn || !video) return;

  function openVideoModal() {
    gift.classList.add("shake");
    videoModal.classList.add("show");

    try {
      video.currentTime = 0;
      video.play().catch(() => {});
    } catch (e) {
      console.warn("Không autoplay được video (gift):", e);
    }

    setTimeout(() => {
      gift.classList.remove("shake");
    }, 600);
  }

  function closeVideoModal() {
    videoModal.classList.remove("show");
    try {
      video.pause();
    } catch (e) {}
  }

  gift.addEventListener("click", () => {
    openVideoModal();
  });

  closeBtn.addEventListener("click", () => {
    closeVideoModal();
  });

  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      closeVideoModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVideoModal();
    }
  });
}

// ---- SNOW GLOBE + VIDEO POPUP ----
function initSnowGlobe() {
  const globe = document.getElementById("snowGlobe");
  const videoModal = document.getElementById("globeVideoModal");
  const closeBtn = document.getElementById("closeGlobeVideoBtn");
  const video = document.getElementById("globeVideo");

  if (!globe || !videoModal || !closeBtn || !video) return;

  function openVideoModal() {
    globe.classList.add("shake");
    videoModal.classList.add("show");

    try {
      video.currentTime = 0;
      video.play().catch(() => {});
    } catch (e) {
      console.warn("Không autoplay được video (globe):", e);
    }

    setTimeout(() => {
      globe.classList.remove("shake");
    }, 800);
  }

  function closeVideoModal() {
    videoModal.classList.remove("show");
    try {
      video.pause();
    } catch (e) {}
  }

  globe.addEventListener("click", () => {
    openVideoModal();
  });

  closeBtn.addEventListener("click", () => {
    closeVideoModal();
  });

  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      closeVideoModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVideoModal();
    }
  });
}

// ---- COUNTDOWN ----
function initCountdown() {
  const el = document.getElementById("countdownTimer");
  if (!el) return;

  function update() {
    const now = new Date();
    let year = now.getFullYear();
    const target = new Date(year, 11, 25, 0, 0, 0); // 25/12

    if (now > target) {
      target.setFullYear(year + 1);
    }

    const diff = target - now;
    const totalSeconds = Math.floor(diff / 1000);

    if (totalSeconds <= 0) {
      el.textContent = "Chúc mừng Giáng sinh! 🎄";
      return;
    }

    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n) => String(n).padStart(2, "0");

    el.textContent = `${days} ngày ${pad(hours)}:${pad(minutes)}:${pad(
      seconds
    )}`;
  }

  update();
  setInterval(update, 1000);
}

// ---- MUSIC ----
function initMusic() {
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("musicToggle");
  if (!audio || !btn) return;

  let isPlaying = false;

  function updateBtn() {
    const label = btn.querySelector(".label");
    const icon = btn.querySelector(".icon");
    if (!label || !icon) return;

    if (isPlaying) {
      icon.textContent = "⏸";
      label.textContent = "Tắt nhạc";
    } else {
      icon.textContent = "🎵";
      label.textContent = "Bật nhạc";
    }
  }

  btn.addEventListener("click", () => {
    if (!isPlaying) {
      audio
        .play()
        .then(() => {
          isPlaying = true;
          updateBtn();
        })
        .catch((err) => {
          console.warn("Không thể phát nhạc (trình duyệt chặn autoplay?):", err);
        });
    } else {
      audio.pause();
      isPlaying = false;
      updateBtn();
    }
  });

  updateBtn();
}

// ---- INIT ALL ----
document.addEventListener("DOMContentLoaded", () => {
  initIntro();
  createSnow();
  initLetterModal();
  initGiftBox();
  initSnowGlobe();
  initCountdown();
  initMusic();
});
