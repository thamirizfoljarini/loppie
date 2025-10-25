export function startSleepTimer(onWakeUp) {
  const wrapper = document.querySelector(".loopie-wrapper");
  const eyes = document.querySelectorAll(".loopie-eye");
  const speech = document.getElementById("loopieSpeech");

  let sleepTimeout;

  function goToSleep() {
    wrapper.style.animation = "none";
    wrapper.style.transform = "translateY(25px) scale(0.9)";
    wrapper.style.filter = "brightness(0.5)";
    eyes.forEach(e => e.style.transform = "scaleY(0.1)");
    speech.textContent = "Zzz... 😴";
    speech.classList.add("active");
  }

  function resetSleep() {
    clearTimeout(sleepTimeout);
    wrapper.style.filter = "brightness(1)";
    wrapper.style.animation = "float 3s infinite";
    eyes.forEach(e => e.style.transform = "scaleY(1)");
    speech.classList.remove("active");

    sleepTimeout = setTimeout(goToSleep, 10000);
  }

  document.getElementById("loopie").addEventListener("click", () => {
    if (wrapper.style.filter === "brightness(0.5)") {
      wakeUp(onWakeUp);
    }
  });

  resetSleep();
  document.addEventListener("mousemove", resetSleep);
}

export function wakeUp() {
  const wrapper = document.querySelector(".loopie-wrapper");
  const eyes = document.querySelectorAll(".loopie-eye");
  const speech = document.getElementById("loopieSpeech");

  const wakePhrases = [
    "Oii oii! ☀️",
    "Já acordei, calma!! 😅",
    "Aah, você está aí! 👀",
    "Foi só um cochilinho... 😴"
  ];

  const phrase = wakePhrases[Math.floor(Math.random() * wakePhrases.length)];

  wrapper.style.filter = "brightness(1)";
  wrapper.style.transform = "translateY(0) scale(1)";
  eyes.forEach(e => e.style.transform = "scaleY(1)");
  speech.textContent = phrase;
  speech.classList.add("active");

  setTimeout(() => speech.classList.remove("active"), 3000);
}
