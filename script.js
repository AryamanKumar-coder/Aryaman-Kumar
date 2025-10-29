const startBtn = document.getElementById("startBtn");
const endBtn = document.getElementById("endBtn");
const localVideo = document.getElementById("localVideo");
const statusText = document.getElementById("statusText");

let stream;

startBtn.onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    localVideo.srcObject = stream;
    statusText.textContent = "Connecting to a random user...";
    startBtn.disabled = true;
    endBtn.disabled = false;

    // Simulated partner connection delay
    setTimeout(() => {
      statusText.textContent = "Connected to a random user (simulation)";
      statusText.style.color = "#1abc9c";
    }, 3000);
  } catch (error) {
    alert("Camera or microphone access denied!");
  }
};

endBtn.onclick = () => {
  if (stream) {
    const tracks = stream.getTracks();
    tracks.forEach(track => track.stop());
    localVideo.srcObject = null;
  }
  statusText.textContent = "Chat ended. Waiting for a random user...";
  startBtn.disabled = false;
  endBtn.disabled = true;
  statusText.style.color = "#ccc";
};
