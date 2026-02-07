let isRemoteUpdate = false;
const video = document.querySelector("video");

if (video) {
  // 1. Listen for YOUR actions (Play/Pause)
  video.addEventListener("play", () => {
    if (!isRemoteUpdate) sendMessage("PLAY", video.currentTime);
    isRemoteUpdate = false;
  });

  video.addEventListener("pause", () => {
    if (!isRemoteUpdate) sendMessage("PAUSE", video.currentTime);
    isRemoteUpdate = false;
  });

  video.addEventListener("seeked", () => {
    if (!isRemoteUpdate) sendMessage("SEEK", video.currentTime);
    isRemoteUpdate = false;
  });

  // 2. Listen for HER actions (via Background Script)
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === "APPLY_PLAY") {
      isRemoteUpdate = true; // Lock to prevent loop
      video.currentTime = msg.time;
      video.play();
    } else if (msg.action === "APPLY_PAUSE") {
      isRemoteUpdate = true;
      video.pause();
    }
  });
}

function sendMessage(action, time) {
  chrome.runtime.sendMessage({ type: "BROADCAST", action, time });
}
