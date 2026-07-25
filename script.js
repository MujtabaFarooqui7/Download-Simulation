let count = 0;
let progressBar = document.querySelector("#progressBar");
let percentage = document.querySelector("#progressText");
let cancelBtn = document.querySelector("#cancelBtn");
let pauseBtn = document.querySelector("#pauseBtn");
let status = document.querySelector("#timeText");
let startBtn = document.querySelector("#startBtn");

let downloadInterval = null;

function startDownload() {
  if (downloadInterval !== null) return;

  downloadInterval = setInterval(() => {
    if (count < 100) {
      count++;
      progressBar.style.width = `${count}%`;
      percentage.textContent = `${count}%`;
      status.textContent = "Downloading...";
    } else {
      status.textContent = "Downloaded.";
    }
  }, 100);
}

startBtn.addEventListener("click", startDownload);

cancelBtn.addEventListener("click", function () {
  count = 0;
  downloadInterval = null;
  clearInterval(downloadInterval);
  progressBar.style.width = `${count}%`;
  percentage.textContent = `${count}%`;
  status.textContent = "Download Canceled.";
});

pauseBtn.addEventListener("click", function () {
  if (downloadInterval !== null) {
    clearInterval(downloadInterval);
    downloadInterval = null;
    status.textContent = "Paused.";
  }
});
