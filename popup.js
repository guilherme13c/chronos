document.getElementById("connectBtn").addEventListener("click", () => {
  const roomId = document.getElementById("roomId").value;
  chrome.runtime.sendMessage({ type: "CONNECT", roomId: roomId });
  alert(`Joined Room: ${roomId}`);
});
