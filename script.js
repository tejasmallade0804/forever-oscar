const title = document.getElementById("title");
const text = title.textContent;
title.textContent = "";

let i = 0;

function type() {
  if (i < text.length) {
    title.textContent += text.charAt(i);
    i++;
    setTimeout(type, 120);
  }
}

type();

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function () {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "⏸ Pause music";
  } else {
    music.pause();
    musicBtn.textContent = "▶ Play music";
  }
});