// content-script.js - Bridge between webpage and extension
console.log("🌉 FocusFlow content script loaded");

// Listen for messages from the webpage
window.addEventListener("message", (event) => {
  // Only accept messages from same origin
  if (event.source !== window) return;
  
  if (event.data.type && event.data.type === "FROM_PAGE") {
    console.log("📨 Content script received from page:", event.data);
    
    // Forward to background script
    chrome.runtime.sendMessage(event.data.payload, (response) => {
      console.log("📬 Background response:", response);
      
      // Send response back to webpage
      window.postMessage({
        type: "FROM_EXTENSION",
        payload: response,
        requestId: event.data.requestId
      }, "*");
    });
  }
});

// Notify webpage that extension is ready
window.postMessage({
  type: "EXTENSION_READY",
  extensionId: chrome.runtime.id
}, "*");

console.log("✅ Content script bridge ready");