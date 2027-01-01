(() => {
  const video = document.getElementById("heroVideo");
  const soundButton = document.getElementById("heroSoundToggle");
  const counter = document.getElementById("heroVideoCount");
  if (!video || !soundButton) return;

  const slides = Array.from({length: 8}, (_, i) =>
    `assets/videos/advertisement-${String(i + 1).padStart(2, "0")}.mp4`
  );
  let current = 0;
  let soundOn = false;

  function updateSoundButton() {
    soundButton.innerHTML = `${soundOn ? "Sound on" : "Sound off"} <span aria-hidden="true">${soundOn ? "◗" : "◖"}</span>`;
    soundButton.setAttribute("aria-pressed", String(soundOn));
  }

  function playSlide(index) {
    current = (index + slides.length) % slides.length;
    video.pause();
    video.src = slides[current];
    video.muted = !soundOn;
    video.currentTime = 0;
    if (counter) counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    updateSoundButton();
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {
      // Some browsers block autoplay; the native play control remains available.
    });
  }

  soundButton.addEventListener("click", () => {
    soundOn = !soundOn;
    video.muted = !soundOn;
    updateSoundButton();
    if (video.paused) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
    }
  });

  video.addEventListener("ended", () => playSlide(current + 1));
  video.addEventListener("error", () => {
    // Skip an unavailable/corrupt file rather than leaving the hero stuck.
    if (current < slides.length - 1) playSlide(current + 1);
  });

  playSlide(0);
})();