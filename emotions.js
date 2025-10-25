export function setMood(mood) {
  const head = document.getElementById("loopieHead");
  const body = document.querySelector(".loopie-body");

  head.className = "loopie-head";
  body.className = "loopie-body";

  switch (mood) {
    case "happy":
      head.style.animation = "happyWiggle 1.2s infinite";
      body.style.animation = "happyWiggle 1.4s infinite";
      break;
    case "sassy":
      head.style.animation = "sassyTilt 1.2s infinite";
      body.style.animation = "sassyTilt 1.4s infinite";
      break;
    case "excited":
      head.style.animation = "excitedPop 1.2s infinite";
      body.style.animation = "excitedPop 1.4s infinite";
      break;
    case "tired":
      head.style.animation = "tiredDrop 1.5s infinite";
      body.style.animation = "tiredDrop 1.8s infinite";
      break;
    case "curious":
      head.style.transform = "translateY(-2px) scale(1.02)";
      break;
  }

  setTimeout(() => {
    head.style.animation = "none";
    body.style.animation = "none";
    head.style.transform = "none";
  }, 3000);
}
