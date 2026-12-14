
const reproductor = document.getElementById("reproductor");

const play = document.getElementById("play");
const pause = document.getElementById("pause");
const volumeDown = document.getElementById("volumeDown");
const volumeUp = document.getElementById("volumeUp");

play.addEventListener("click", function() {
    reproductor.play();
});

pause.addEventListener("click", function() {
    reproductor.pause();
});

volumeDown.addEventListener("click", function() {
    reproductor.volume = Math.max(0, reproductor.volume - 0.1);
});

volumeUp.addEventListener("click", function() {
    reproductor.volume = Math.min(1, reproductor.volume + 0.1);
});
