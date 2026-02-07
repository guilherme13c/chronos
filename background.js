import { joinRoom } from "./trystero-torrent.min.js";

// Configuration
const config = { appId: "lovesync_demo_app" };
let room;
let sendStream;

// Listen for the Popup to tell us to "Connect"
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "CONNECT") {
    initP2P(msg.roomId);
  } else if (msg.type === "BROADCAST") {
    // Forward message from Content Script -> P2P Network
    if (sendStream) sendStream(msg);
  }
});

function initP2P(roomId) {
  room = joinRoom(config, roomId);

  // Set up the data channel
  const [sendCmd, getCmd] = room.makeAction("sync");
  sendStream = sendCmd;

  // When we receive data from HER
  getCmd((data, peerId) => {
    console.log("Received from GF:", data);

    // Forward P2P message -> Content Script (Netflix tab)
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: "APPLY_" + data.action,
          time: data.time,
        });
      }
    });
  });

  room.onPeerJoin((id) => console.log("Girlfriend connected:", id));
}
