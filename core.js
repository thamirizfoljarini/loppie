import { setMood } from "./emotions.js";
import { startSleepTimer, wakeUp } from "./sleep.js";

document.addEventListener("DOMContentLoaded", () => {
  const loopie = document.getElementById("loopie");
  const speech = document.getElementById("loopieSpeech");
  const blushes = document.querySelectorAll(".blush");
  const smile = document.getElementById("smile");
  const pupils = document.querySelectorAll(".pupil");

  const phrases = [
    { text: "Hehe!", mood: "happy" },
    { text: "Oi de novo!", mood: "happy" },
    { text: "Tô te vendo 👀", mood: "curious" },
    { text: "Cuidado! 😉", mood: "sassy" },
    { text: "Não me provoque 😜", mood: "sassy" },
    { text: "Codar é viver 💻", mood: "excited" },
    { text: "Loop infinito de fofura ♻️", mood: "excited" },
    { text: "Beep boop 💙", mood: "happy" },
    { text: "Um bug por dia mantém o sono distante 😴", mood: "tired" },
    { text: "Me dá café! ☕", mood: "tired" }
  ];

  let lastIndex = -1;
  let isAnimating = false;

  function getRandomPhrase() {
    let i;
    do {
      i = Math.floor(Math.random() * phrases.length);
    } while (i === lastIndex);
    lastIndex = i;
    return phrases[i];
  }

  loopie.addEventListener("click", () => {
    if (isAnimating) return;
    isAnimating = true;
    const { text, mood } = getRandomPhrase();
    setMood(mood);
    speech.textContent = text;
    speech.classList.add("active");
    smile.classList.add("active");
    blushes.forEach(b => b.classList.add("active"));

    setTimeout(() => {
      speech.classList.remove("active");
      smile.classList.remove("active");
      blushes.forEach(b => b.classList.remove("active"));
      isAnimating = false;
    }, 3000);
  });

  document.addEventListener("mousemove", e => {
    pupils.forEach(p => {
      const r = p.parentElement.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / 30;
      const dy = (e.clientY - (e.clientY - (r.top + r.height / 2))) / 30;
      p.style.transform = `translate(${dx}px, ${dy}px)`;
    });
  });

  startSleepTimer(wakeUp);
});
