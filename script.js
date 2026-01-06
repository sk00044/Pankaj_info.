setTimeout(() => {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
}, 2000);

function openInsta() {
  window.open(
    "https://www.instagram.com/king_pankaj_siwan512?igsh=ZHo4OTN3ZnU1amZs",
    "_blank"
  );
}

function playVideo() {
  const video = document.getElementById("favVideo");
  video.style.display = "block";
  video.play();

  video.onended = () => {
    video.style.display = "none";
    video.currentTime = 0;
  };
}
