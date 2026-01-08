// let activeTabId = null;
// let activeUrl = null;
// let startTime = null;

// function getDomain(url) {
//   try {
//     if (!url.startsWith("http")) return null;
//     return new URL(url).hostname;
//   } catch {
//     return null;
//   }
// }

// function saveUsage(site, timeSpent) {
//   if (!site || timeSpent <= 0) return;

//   chrome.storage.local.get(["usage"], (result) => {
//     const usage = result.usage || [];

//     usage.push({
//       site,
//       timeSpentMs: timeSpent,
//       timestamp: Date.now()
//     });

//     chrome.storage.local.set({ usage });
//   });
// }

// chrome.tabs.onActivated.addListener(async (activeInfo) => {
//   if (activeUrl && startTime) {
//     saveUsage(activeUrl, Date.now() - startTime);
//   }

//   const tab = await chrome.tabs.get(activeInfo.tabId);
//   const domain = getDomain(tab.url);

//   activeTabId = activeInfo.tabId;
//   activeUrl = domain;
//   startTime = domain ? Date.now() : null;
// });

// chrome.windows.onFocusChanged.addListener(() => {
//   if (activeUrl && startTime) {
//     saveUsage(activeUrl, Date.now() - startTime);
//   }
//   startTime = null;
// });

// let activeTabId = null;
// let activeUrl = null;
// let startTime = null;
// const BACKEND_URL = "http://localhost:8000";

// function getDomain(url) {
//   try {
//     if (!url || !url.startsWith("http")) return null;
//     return new URL(url).hostname;
//   } catch {
//     return null;
//   }
// }

// // Function to send usage data to backend
// async function sendToBackend(site, timeSpent, timestamp) {
//   if (!site || timeSpent <= 0) return;

//   try {
//     const response = await fetch(`${BACKEND_URL}/api/time/usage`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         site: site,
//         timeSpentMs: timeSpent,
//         timestamp: timestamp
//       })
//     });

//     if (!response.ok) {
//       console.error("Failed to send data to backend:", await response.text());
//     } else {
//       console.log("Data sent successfully:", await response.json());
//     }
//   } catch (error) {
//     console.error("Error sending to backend:", error);
//   }
// }

// // Keep local storage for offline functionality
// function saveUsage(site, timeSpent) {
//   if (!site || timeSpent <= 0) return;

//   const timestamp = Date.now();
  
//   // Save locally
//   chrome.storage.local.get(["usage"], (result) => {
//     const usage = result.usage || [];
    
//     usage.push({
//       site,
//       timeSpentMs: timeSpent,
//       timestamp: timestamp
//     });

//     // Keep only last 1000 records to prevent storage overflow
//     if (usage.length > 1000) {
//       usage.splice(0, usage.length - 1000);
//     }

//     chrome.storage.local.set({ usage });
//   });

//   // Send to backend
//   sendToBackend(site, timeSpent, timestamp);
// }

// // Sync offline data when coming online
// async function syncOfflineData() {
//   chrome.storage.local.get(["usage"], async (result) => {
//     const usage = result.usage || [];
    
//     if (usage.length > 0) {
//       try {
//         const response = await fetch(`${BACKEND_URL}/api/usage/batch`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ records: usage })
//         });

//         if (response.ok) {
//           // Clear local storage after successful sync
//           chrome.storage.local.set({ usage: [] });
//           console.log("Offline data synced successfully");
//         }
//       } catch (error) {
//         console.error("Failed to sync offline data:", error);
//       }
//     }
//   });
// }

// // Check network and sync when online
// chrome.runtime.onStartup.addListener(() => {
//   syncOfflineData();
// });

// chrome.tabs.onActivated.addListener(async (activeInfo) => {
//   if (activeUrl && startTime) {
//     saveUsage(activeUrl, Date.now() - startTime);
//   }

//   const tab = await chrome.tabs.get(activeInfo.tabId);
//   const domain = getDomain(tab.url);

//   activeTabId = activeInfo.tabId;
//   activeUrl = domain;
//   startTime = domain ? Date.now() : null;
// });

// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (tabId === activeTabId && changeInfo.url) {
//     if (activeUrl && startTime) {
//       saveUsage(activeUrl, Date.now() - startTime);
//     }
    
//     const domain = getDomain(changeInfo.url);
//     activeUrl = domain;
//     startTime = domain ? Date.now() : null;
//   }
// });

// chrome.windows.onFocusChanged.addListener((windowId) => {
//   if (windowId === chrome.windows.WINDOW_ID_NONE) {
//     // Window lost focus
//     if (activeUrl && startTime) {
//       saveUsage(activeUrl, Date.now() - startTime);
//     }
//     startTime = null;
//   } else {
//     // Window gained focus - resume timing if we have an active URL
//     if (activeUrl) {
//       startTime = Date.now();
//     }
//   }
// });

// let activeTabId = null;
// let activeUrl = null;
// let startTime = null;
// const BACKEND_URL = "http://localhost:8000";

// function getDomain(url) {
//   try {
//     if (!url || !url.startsWith("http")) return null;
//     return new URL(url).hostname;
//   } catch {
//     return null;
//   }
// }

// // Fixed sendToBackend function
// async function sendToBackend(site, timeSpent) {
//   if (!site || timeSpent <= 0) return;

//   try {
//     console.log("📤 Sending to backend:", { site, timeSpent });
    
//     const response = await fetch(`${BACKEND_URL}/api/usage`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         site: site,
//         timeSpentMs: timeSpent,
//         timestamp: Date.now()
//       })
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error("❌ Backend error:", errorText);
//       throw new Error(`HTTP ${response.status}: ${errorText}`);
//     }
    
//     const data = await response.json();
//     console.log("✅ Backend response:", data);
//     return data;
    
//   } catch (error) {
//     console.error("❌ Failed to send to backend:", error);
    
//     // Fallback: Save to local storage
//     chrome.storage.local.get(["pendingData"], (result) => {
//       const pendingData = result.pendingData || [];
//       pendingData.push({ 
//         site, 
//         timeSpentMs: timeSpent, 
//         timestamp: Date.now() 
//       });
//       chrome.storage.local.set({ pendingData });
//       console.log("💾 Saved to pending data");
//     });
    
//     throw error;
//   }
// }

// function saveUsage(site, timeSpent) {
//   if (!site || timeSpent <= 0) return;

//   console.log("💾 Saving usage:", { site, timeSpent });
  
//   // Send to backend
//   sendToBackend(site, timeSpent).catch(error => {
//     console.error("Failed to sync, keeping locally");
//   });

//   // Also save locally for backup
//   chrome.storage.local.get(["usage"], (result) => {
//     const usage = result.usage || [];
    
//     usage.push({
//       site,
//       timeSpentMs: timeSpent,
//       timestamp: Date.now()
//     });

//     // Keep only last 1000 records
//     if (usage.length > 1000) {
//       usage.splice(0, usage.length - 1000);
//     }

//     chrome.storage.local.set({ usage });
//   });
// }

// // Sync pending data on startup
// chrome.runtime.onStartup.addListener(() => {
//   chrome.storage.local.get(["pendingData"], async (result) => {
//     const pendingData = result.pendingData || [];
//     if (pendingData.length > 0) {
//       console.log(`🔄 Syncing ${pendingData.length} pending records`);
//       try {
//         const response = await fetch(`${BACKEND_URL}/api/usage/batch`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ records: pendingData })
//         });
        
//         if (response.ok) {
//           chrome.storage.local.set({ pendingData: [] });
//           console.log("✅ Pending data synced");
//         }
//       } catch (error) {
//         console.error("❌ Failed to sync pending data:", error);
//       }
//     }
//   });
// });

// // Tab activation handler
// chrome.tabs.onActivated.addListener(async (activeInfo) => {
//   if (activeUrl && startTime) {
//     const timeSpent = Date.now() - startTime;
//     if (timeSpent > 1000) { // Only save if > 1 second
//       saveUsage(activeUrl, timeSpent);
//     }
//   }

//   const tab = await chrome.tabs.get(activeInfo.tabId);
//   const domain = getDomain(tab.url);

//   activeTabId = activeInfo.tabId;
//   activeUrl = domain;
//   startTime = domain ? Date.now() : null;
  
//   console.log("🔍 Tab switched to:", domain);
// });

// // Tab URL update handler
// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (tabId === activeTabId && changeInfo.url) {
//     if (activeUrl && startTime) {
//       const timeSpent = Date.now() - startTime;
//       if (timeSpent > 1000) {
//         saveUsage(activeUrl, timeSpent);
//       }
//     }
    
//     const domain = getDomain(changeInfo.url);
//     activeUrl = domain;
//     startTime = domain ? Date.now() : null;
    
//     console.log("🔄 URL changed to:", domain);
//   }
// });

// // Window focus handler
// chrome.windows.onFocusChanged.addListener((windowId) => {
//   if (windowId === chrome.windows.WINDOW_ID_NONE) {
//     // Window lost focus
//     if (activeUrl && startTime) {
//       const timeSpent = Date.now() - startTime;
//       if (timeSpent > 1000) {
//         saveUsage(activeUrl, timeSpent);
//       }
//     }
//     startTime = null;
//     console.log("👋 Window lost focus");
//   } else {
//     // Window gained focus
//     if (activeUrl) {
//       startTime = Date.now();
//       console.log("🎯 Window focused, resuming timer for:", activeUrl);
//     }
//   }
// });

// // Extension startup
// chrome.runtime.onInstalled.addListener(() => {
//   console.log("🚀 Time Tracker extension installed/updated");
// });

// console.log("🚀 FocusFlow background script starting...");
// console.log("Extension ID:", chrome.runtime.id);

// // Test: Log when extension is ready
// chrome.runtime.onInstalled.addListener(() => {
//   console.log("✅ FocusFlow extension installed/updated");
//   console.log("✅ Background script ready to receive messages");
// });

// // Test: Log when receiving external messages
// chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
//   console.log("🌐 External message received:", message, "from:", sender);
//   if (message.action === "ping") {
//     sendResponse({ success: true, external: true });
//     return true;
//   }
// });

// let activeTabId = null;
// let activeUrl = null;
// let startTime = null;
// let focusModeEnabled = false;
// const BACKEND_URL = "http://localhost:8000";

// // Default blocked sites
// let blockedSites = [
//   "youtube.com",
//   "instagram.com",
//   "facebook.com",
//   "twitter.com",
//   "x.com",
//   "reddit.com",
//   "tiktok.com",
//   "netflix.com",
//   "twitch.tv",
//   "9gag.com",
//   "pinterest.com"
// ];

// // Load settings from storage
// chrome.storage.local.get(['focusMode', 'blockedSites'], (result) => {
//   focusModeEnabled = result.focusMode || false;
//   if (result.blockedSites) {
//     blockedSites = result.blockedSites;
//   }
//   updateBadge();
//   updateBlockingRules();
//   console.log("✅ Settings loaded");
// });

// function getDomain(url) {
//   try {
//     if (!url || !url.startsWith("http")) return null;
//     return new URL(url).hostname.replace('www.', '');
//   } catch {
//     return null;
//   }
// }

// // ========== TIME TRACKING ==========

// async function sendToBackend(site, timeSpent) {
//   if (!site || timeSpent <= 0) return;

//   try {
//     console.log("📤 Sending to backend:", { site, timeSpent });
    
//     const response = await fetch(`${BACKEND_URL}/api/usage`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         site: site,
//         timeSpentMs: timeSpent,
//         timestamp: Date.now()
//       })
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error("❌ Backend error:", errorText);
//       throw new Error(`HTTP ${response.status}: ${errorText}`);
//     }
    
//     const data = await response.json();
//     console.log("✅ Backend response:", data);
//     return data;
    
//   } catch (error) {
//     console.error("❌ Failed to send to backend:", error);
    
//     // Fallback: Save to local storage
//     chrome.storage.local.get(["pendingData"], (result) => {
//       const pendingData = result.pendingData || [];
//       pendingData.push({ 
//         site, 
//         timeSpentMs: timeSpent, 
//         timestamp: Date.now() 
//       });
//       chrome.storage.local.set({ pendingData });
//       console.log("💾 Saved to pending data");
//     });
    
//     throw error;
//   }
// }

// function saveUsage(site, timeSpent) {
//   if (!site || timeSpent <= 0) return;

//   console.log("💾 Saving usage:", { site, timeSpent });
  
//   // Send to backend
//   sendToBackend(site, timeSpent).catch(error => {
//     console.error("Failed to sync, keeping locally");
//   });

//   // Also save locally for backup
//   chrome.storage.local.get(["usage"], (result) => {
//     const usage = result.usage || [];
    
//     usage.push({
//       site,
//       timeSpentMs: timeSpent,
//       timestamp: Date.now()
//     });

//     // Keep only last 1000 records
//     if (usage.length > 1000) {
//       usage.splice(0, usage.length - 1000);
//     }

//     chrome.storage.local.set({ usage });
//   });
// }

// // ========== FOCUS MODE CONTROL ==========

// function toggleFocusMode(enabled) {
//   focusModeEnabled = enabled;
//   chrome.storage.local.set({ focusMode: enabled });
  
//   updateBadge();
//   updateBlockingRules();
  
//   if (enabled) {
//     console.log("🎯 Focus mode ENABLED");
//     showNotification("Focus Mode Enabled", "Distracting sites are now blocked.");
    
//     // Check current tab
//     chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
//       if (tabs[0]) {
//         const domain = getDomain(tabs[0].url);
//         if (isSiteBlocked(tabs[0].url)) {
//           // Redirect to block page using tabs API
//           chrome.tabs.update(tabs[0].id, {
//             url: `blocked.html?site=${encodeURIComponent(domain || 'unknown')}`
//           });
//         }
//       }
//     });
//   } else {
//     console.log("🎯 Focus mode DISABLED");
//     showNotification("Focus Mode Disabled", "All sites are now accessible.");
//   }
// }

// function isSiteBlocked(url) {
//   if (!focusModeEnabled || !url) return false;
  
//   const domain = getDomain(url);
//   if (!domain) return false;
  
//   return blockedSites.some(site => domain.includes(site));
// }

// function updateBadge() {
//   if (focusModeEnabled) {
//     chrome.action.setBadgeText({ text: "ON" });
//     chrome.action.setBadgeBackgroundColor({ color: "#4CAF50" });
//   } else {
//     chrome.action.setBadgeText({ text: "" });
//   }
// }

// function showNotification(title, message) {
//   chrome.notifications.create({
//     type: "basic",
//     title: title,
//     message: message,
//     priority: 2
//   });
// }

// // // ========== BLOCKING RULES (Manifest V3) ==========

// // function updateBlockingRules() {
// //   if (!focusModeEnabled) {
// //     // Remove all blocking rules
// //     chrome.declarativeNetRequest.updateDynamicRules({
// //       removeRuleIds: blockedSites.flatMap((_, index) => [index * 2 + 1, index * 2 + 2])
// //     });
// //     return;
// //   }

// //   // Create blocking rules for each site
// //   const rules = blockedSites.map((site, index) => ({
// //     id: index + 1,
// //     priority: 1,
// //     action: {
// //       type: "block"
// //     },
// //     condition: {
// //       urlFilter: `*://*.${site}/*`,
// //       resourceTypes: ["main_frame"]
// //     }
// //   }));

// //   // Update rules
// //   chrome.declarativeNetRequest.updateDynamicRules({
// //     removeRuleIds: blockedSites.map((_, index) => index + 1),
// //     addRules: rules
// //   });

// //   console.log(`✅ Updated blocking rules for ${blockedSites.length} sites`);
// // }

// // ========== FIXED BLOCKING RULES ==========

// function updateBlockingRules() {
//   console.log("🛠️ updateBlockingRules() executing...");
//   console.log("Focus mode:", focusModeEnabled);
//   console.log("Sites to block:", blockedSites);
  
//   // Always remove existing rules first
//   const removeIds = [];
//   for (let i = 1; i <= blockedSites.length * 2; i++) {
//     removeIds.push(i);
//   }
  
//   console.log("Removing rule IDs:", removeIds);
  
//   chrome.declarativeNetRequest.updateDynamicRules({
//     removeRuleIds: removeIds
//   }, () => {
//     console.log("✅ Old rules removed");
    
//     if (!focusModeEnabled) {
//       console.log("Focus mode OFF - no rules added");
//       return;
//     }
    
//     // Create new rules
//     const rules = [];
//     let ruleId = 1;
    
//     blockedSites.forEach(site => {
//       // Clean the site (remove protocols and www)
//       const cleanSite = site.toLowerCase()
//         .replace(/^(https?:\/\/)/, '')
//         .replace(/^www\./, '');
      
//       // Create TWO rules for each site
//       // Rule 1: Without www (reddit.com)
//       rules.push({
//         id: ruleId++,
//         priority: 1,
//         action: { type: "block" },
//         condition: {
//           urlFilter: `||${cleanSite}`,
//           resourceTypes: ["main_frame"]
//         }
//       });
      
//       // Rule 2: With www (www.reddit.com)
//       rules.push({
//         id: ruleId++,
//         priority: 1,
//         action: { type: "block" },
//         condition: {
//           urlFilter: `||www.${cleanSite}`,
//           resourceTypes: ["main_frame"]
//         }
//       });
      
//       console.log(`Added rules for: ${cleanSite}`);
//     });
    
//     console.log(`📋 Adding ${rules.length} rules:`, rules);
    
//     chrome.declarativeNetRequest.updateDynamicRules({
//       addRules: rules
//     }, () => {
//       console.log("✅ Rules update attempted");
      
//       // Verify the rules were added
//       chrome.declarativeNetRequest.getDynamicRules(rules => {
//         console.log(`🎯 Verification: ${rules.length} rules active`);
//         if (rules.length > 0) {
//           console.log("First rule:", rules[0]);
//         }
//       });
//     });
//   });
// }


// // ========== EVENT HANDLERS ==========

// // Tab activation handler
// chrome.tabs.onActivated.addListener(async (activeInfo) => {
//   if (activeUrl && startTime) {
//     const timeSpent = Date.now() - startTime;
//     if (timeSpent > 1000) {
//       saveUsage(activeUrl, timeSpent);
//     }
//   }

//   const tab = await chrome.tabs.get(activeInfo.tabId);
//   const domain = getDomain(tab.url);

//   activeTabId = activeInfo.tabId;
//   activeUrl = domain;
//   startTime = domain ? Date.now() : null;
// });

// // Tab URL update handler
// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (tabId === activeTabId && changeInfo.url) {
//     if (activeUrl && startTime) {
//       const timeSpent = Date.now() - startTime;
//       if (timeSpent > 1000) {
//         saveUsage(activeUrl, timeSpent);
//       }
//     }
    
//     const domain = getDomain(changeInfo.url);
//     activeUrl = domain;
//     startTime = domain ? Date.now() : null;
//   }
// });

// // Window focus handler
// chrome.windows.onFocusChanged.addListener((windowId) => {
//   if (windowId === chrome.windows.WINDOW_ID_NONE) {
//     if (activeUrl && startTime) {
//       const timeSpent = Date.now() - startTime;
//       if (timeSpent > 1000) {
//         saveUsage(activeUrl, timeSpent);
//       }
//     }
//     startTime = null;
//   } else {
//     if (activeUrl) {
//       startTime = Date.now();
//     }
//   }
// });

// // ========== MESSAGE HANDLER ==========

// // chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
// //   console.log("📩 Received message:", message);
  
// //   switch (message.action) {
// //     case "ping":
// //       sendResponse({ 
// //         success: true, 
// //         name: "FocusFlow", 
// //         version: "1.0",
// //         focusMode: focusModeEnabled,
// //         blockedSitesCount: blockedSites.length
// //       });
// //       break;
      
// //     case "toggleFocusMode":
// //       toggleFocusMode(message.enabled);
// //       sendResponse({ success: true });
// //       break;
      
// //     case "getFocusModeStatus":
// //       sendResponse({ enabled: focusModeEnabled });
// //       break;
      
// //     case "addBlockedSite":
// //       if (!blockedSites.includes(message.site)) {
// //         blockedSites.push(message.site);
// //         chrome.storage.local.set({ blockedSites });
// //         updateBlockingRules();
// //         console.log(`✅ Added ${message.site} to blocked list`);
// //       }
// //       sendResponse({ success: true });
// //       break;
      
// //     case "removeBlockedSite":
// //       blockedSites = blockedSites.filter(site => site !== message.site);
// //       chrome.storage.local.set({ blockedSites });
// //       updateBlockingRules();
// //       console.log(`✅ Removed ${message.site} from blocked list`);
// //       sendResponse({ success: true });
// //       break;
      
// //     case "getBlockedSites":
// //       sendResponse({ sites: blockedSites });
// //       break;
// //   }
  
// //   return true;
// // });

// // In background.js - FIXED MESSAGE HANDLER
// chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//   console.log("📩 Background received message:", message, "from:", sender);
  
//   // Handle different message types
//   switch (message.action) {
//     case "ping":
//       console.log("✅ Sending ping response");
//       // Send response immediately
//       sendResponse({ 
//         success: true, 
//         name: "FocusFlow", 
//         version: "1.0",
//         focusMode: focusModeEnabled,
//         blockedSitesCount: blockedSites.length || 0,
//         timestamp: Date.now()
//       });
//       return true; // ✅ IMPORTANT: Keep message channel open
      
//     case "getFocusModeStatus":
//       sendResponse({ enabled: focusModeEnabled });
//       return true;
      
//     case "getBlockedSites":
//       sendResponse({ sites: blockedSites || [] });
//       return true;
      
//     case "addBlockedSite":
//       if (!blockedSites.includes(message.site)) {
//         blockedSites.push(message.site);
//         chrome.storage.local.set({ blockedSites });
//         console.log(`✅ Added ${message.site} to blocked list`);
//       }
//       sendResponse({ success: true });
//       return true;
      
//     case "removeBlockedSite":
//       blockedSites = blockedSites.filter(site => site !== message.site);
//       chrome.storage.local.set({ blockedSites });
//       console.log(`✅ Removed ${message.site} from blocked list`);
//       sendResponse({ success: true });
//       return true;
      
//     case "toggleFocusMode":
//       toggleFocusMode(message.enabled);
//       sendResponse({ success: true });
//       return true;
      
//     default:
//       console.log("Unknown action:", message.action);
//       sendResponse({ error: "Unknown action" });
//       return true;
//   }
  
//   // Return true to indicate we'll respond asynchronously
//   // return true; // This line is commented because we return true in each case
// });

// // ========== INITIALIZATION ==========

// // Sync pending data on startup
// chrome.runtime.onStartup.addListener(() => {
//   chrome.storage.local.get(["pendingData"], async (result) => {
//     const pendingData = result.pendingData || [];
//     if (pendingData.length > 0) {
//       console.log(`🔄 Syncing ${pendingData.length} pending records`);
//       try {
//         const response = await fetch(`${BACKEND_URL}/api/usage/batch`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ records: pendingData })
//         });
        
//         if (response.ok) {
//           chrome.storage.local.set({ pendingData: [] });
//           console.log("✅ Pending data synced");
//         }
//       } catch (error) {
//         console.error("❌ Failed to sync pending data:", error);
//       }
//     }
//   });
// });

// chrome.runtime.onInstalled.addListener(() => {
//   console.log("🚀 FocusFlow extension installed");
  
//   // Set default settings
//   chrome.storage.local.get(['blockedSites'], (result) => {
//     if (!result.blockedSites) {
//       chrome.storage.local.set({ blockedSites: blockedSites });
//     }
//   });
  
//   updateBadge();
// });


//Background.js
console.log("🚀 FocusFlow background script starting...");

// ========== SERVICE WORKER KEEP-ALIVE ==========

// Keep service worker alive with periodic activity
let keepAliveInterval;

function startKeepAlive() {
  console.log("🔋 Starting service worker keep-alive");
  
  // Send a dummy message every 20 seconds
  keepAliveInterval = setInterval(() => {
    chrome.runtime.sendMessage({ action: "keepAlive" }, (response) => {
      if (chrome.runtime.lastError) {
        console.log("⚡ Keep-alive pulse");
      }
    });
  }, 20000);
}

function stopKeepAlive() {
  if (keepAliveInterval) {
    clearInterval(keepAliveInterval);
    console.log("🔋 Stopped keep-alive");
  }
}

// Listen for keepAlive messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "keepAlive") {
    sendResponse({ alive: true, timestamp: Date.now() });
    return true;
  }
});

// Start keep-alive when installed
chrome.runtime.onInstalled.addListener(() => {
  startKeepAlive();
});

// Also start on startup
chrome.runtime.onStartup.addListener(() => {
  startKeepAlive();
});

// Stop when extension is suspended
chrome.runtime.onSuspend.addListener(() => {
  stopKeepAlive();
});

console.log("🚀 FocusFlow service worker STARTED at", new Date().toISOString());

// ========== GLOBAL VARIABLES ==========
let activeTabId = null;
let activeUrl = null;
let startTime = null;
let focusModeEnabled = false;
let blockedSites = [];

const BACKEND_URL = "http://localhost:8000";

// Initialize default blocked sites
const DEFAULT_BLOCKED_SITES = [
  "youtube.com",
  "instagram.com",
  "facebook.com", 
  "twitter.com",
  "x.com",
  "reddit.com",
  "tiktok.com",
  "netflix.com",
  "twitch.tv",
  "9gag.com",
  "pinterest.com"
];

// ========== INITIALIZATION ==========

// Load settings on startup
chrome.runtime.onStartup.addListener(initializeExtension);
chrome.runtime.onInstalled.addListener(initializeExtension);

function initializeExtension() {
  console.log("🔄 Initializing FocusFlow extension...");
  
  chrome.storage.local.get(['focusMode', 'blockedSites'], (result) => {
    // Load focus mode setting
    focusModeEnabled = result.focusMode || false;
    
    // Load blocked sites (use defaults if none exist)
    blockedSites = result.blockedSites || DEFAULT_BLOCKED_SITES;
    
    // Save defaults if first run
    if (!result.blockedSites) {
      chrome.storage.local.set({ blockedSites: DEFAULT_BLOCKED_SITES });
    }
    
    console.log("✅ Settings loaded:", { 
      focusMode: focusModeEnabled, 
      blockedSitesCount: blockedSites.length 
    });
    
    // Update UI and rules
    updateBadge();
    updateBlockingRules();
  });
}

// ========== UTILITY FUNCTIONS ==========

function getDomain(url) {
  try {
    if (!url || !url.startsWith("http")) return null;
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

// ========== TIME TRACKING ==========

async function sendToBackend(site, timeSpent) {
  if (!site || timeSpent <= 0) return;

  try {
    const response = await fetch(`${BACKEND_URL}/api/usage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site: site,
        timeSpentMs: timeSpent,
        timestamp: Date.now()
      })
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("❌ Backend error:", error);
    // Save to pending data for later sync
    chrome.storage.local.get(["pendingData"], (result) => {
      const pendingData = result.pendingData || [];
      pendingData.push({ site, timeSpentMs: timeSpent, timestamp: Date.now() });
      chrome.storage.local.set({ pendingData });
    });
    throw error;
  }
}

function saveUsage(site, timeSpent) {
  if (!site || timeSpent <= 0) return;
  
  // Send to backend (fire and forget)
  sendToBackend(site, timeSpent).catch(() => {
    console.log("📦 Data saved locally for later sync");
  });
}

// ========== FOCUS MODE CONTROL ==========

function toggleFocusMode(enabled) {
  console.log(`🎯 Toggling focus mode: ${enabled ? 'ON' : 'OFF'}`);
  focusModeEnabled = enabled;
  
  // Save to storage
  chrome.storage.local.set({ focusMode: enabled });
  
  // Update UI and rules
  updateBadge();
  updateBlockingRules();
  
  // Show notification
  if (enabled) {
    chrome.notifications.create({
      type: "basic",
      title: "Focus Mode Enabled",
      message: "Distracting sites are now blocked",
      iconUrl: "icon-48.png"
    });
    
    // Check current tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && isSiteBlocked(tabs[0].url)) {
        chrome.tabs.update(tabs[0].id, {
          url: chrome.runtime.getURL("blocked.html") + 
               `?site=${encodeURIComponent(getDomain(tabs[0].url) || 'this site')}`
        });
      }
    });
  }
}

function isSiteBlocked(url) {
  if (!focusModeEnabled || !url) return false;
  
  const domain = getDomain(url);
  if (!domain) return false;
  
  return blockedSites.some(site => {
    const cleanSite = site.replace(/^(https?:\/\/)?(www\.)?/, '');
    return domain === cleanSite || 
           domain === `www.${cleanSite}` || 
           domain.endsWith(`.${cleanSite}`);
  });
}

function updateBadge() {
  if (focusModeEnabled) {
    chrome.action.setBadgeText({ text: "ON" });
    chrome.action.setBadgeBackgroundColor({ color: "#4CAF50" });
  } else {
    chrome.action.setBadgeText({ text: "" });
  }
}

// ========== FIXED BLOCKING RULES ==========

function updateBlockingRules() {
  console.log("🛡️ Updating blocking rules...");
  console.log("Focus mode:", focusModeEnabled ? "ENABLED" : "DISABLED");
  console.log("Sites to block:", blockedSites);
  
  // First, remove ALL existing dynamic rules
  chrome.declarativeNetRequest.getDynamicRules(existingRules => {
    const removeIds = existingRules.map(rule => rule.id);
    
    if (removeIds.length > 0) {
      chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: removeIds
      }, () => {
        console.log(`🗑️ Removed ${removeIds.length} old rules`);
        if (focusModeEnabled) addNewBlockingRules();
      });
    } else if (focusModeEnabled) {
      addNewBlockingRules();
    } else {
      console.log("🔓 Focus mode OFF - no blocking rules active");
    }
  });
}

function addNewBlockingRules() {
  const rules = [];
  let ruleId = 1000; // Start from 1000 to avoid conflicts
  
  blockedSites.forEach(site => {
    // Clean the site domain
    const cleanSite = site.toLowerCase()
      .replace(/^(https?:\/\/)/, '')
      .replace(/^www\./, '')
      .replace(/\/.*$/, ''); // Remove paths
    
    if (!cleanSite || cleanSite.length < 3) return;
    
    // Create rules for different URL patterns
    const patterns = [
      `||${cleanSite}^`,      // Exact domain
      `||*.${cleanSite}^`,    // All subdomains
      `||www.${cleanSite}^`   // www subdomain
    ];
    
    patterns.forEach(pattern => {
      rules.push({
        id: ruleId++,
        priority: 1,
        action: { type: "block" },
        condition: {
          urlFilter: pattern,
          resourceTypes: ["main_frame"]
        }
      });
    });
    
    console.log(`📝 Added rules for: ${cleanSite}`);
  });
  
  if (rules.length === 0) {
    console.log("⚠️ No rules to add");
    return;
  }
  
  // Add new rules
  chrome.declarativeNetRequest.updateDynamicRules({
    addRules: rules
  }, () => {
    console.log(`✅ Added ${rules.length} blocking rules`);
    
    // Verify rules were added
    chrome.declarativeNetRequest.getDynamicRules(activeRules => {
      console.log(`🎯 ${activeRules.length} rules now active`);
      
      // Test specific sites
      testBlockingRules();
    });
  });
}

function testBlockingRules() {
  console.log("🧪 Testing blocking rules:");
  
  const testSites = [
    "https://www.reddit.com",
    "https://reddit.com",
    "https://www.youtube.com",
    "https://youtube.com"
  ];
  
  chrome.declarativeNetRequest.getDynamicRules(rules => {
    testSites.forEach(site => {
      const domain = getDomain(site);
      const cleanSite = domain?.replace('www.', '');
      const isBlocked = rules.some(rule => {
        const pattern = rule.condition.urlFilter;
        return pattern.includes(cleanSite || '');
      });
      console.log(`  ${site}: ${isBlocked ? '✅ BLOCKED' : '❌ NOT BLOCKED'}`);
    });
  });
}

// ========== EVENT HANDLERS ==========

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  if (activeUrl && startTime) {
    const timeSpent = Date.now() - startTime;
    if (timeSpent > 1000) saveUsage(activeUrl, timeSpent);
  }
  
  const tab = await chrome.tabs.get(activeInfo.tabId);
  const domain = getDomain(tab.url);
  
  activeTabId = activeInfo.tabId;
  activeUrl = domain;
  startTime = domain ? Date.now() : null;
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url) {
    // Check if newly navigated site should be blocked
    if (focusModeEnabled && isSiteBlocked(changeInfo.url)) {
      console.log(`🚫 Blocking navigation to: ${changeInfo.url}`);
      
      // Small delay to let the blocking rule work, then redirect
      setTimeout(() => {
        chrome.tabs.get(tabId, (currentTab) => {
          if (currentTab && currentTab.url === changeInfo.url) {
            chrome.tabs.update(tabId, {
              url: chrome.runtime.getURL("blocked.html") + 
                   `?site=${encodeURIComponent(getDomain(changeInfo.url) || 'this site')}`
            });
          }
        });
      }, 100);
    }
    
    // Time tracking
    if (tabId === activeTabId && activeUrl && startTime) {
      const timeSpent = Date.now() - startTime;
      if (timeSpent > 1000) saveUsage(activeUrl, timeSpent);
    }
    
    const domain = getDomain(changeInfo.url);
    activeUrl = domain;
    startTime = domain ? Date.now() : null;
  }
});

// ========== MESSAGE HANDLER ==========

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("📩 Message received:", message.action);
  
  switch (message.action) {
    case "ping":
      sendResponse({ 
        success: true, 
        name: "FocusFlow", 
        version: "1.0",
        focusMode: focusModeEnabled,
        blockedSitesCount: blockedSites.length,
        timestamp: Date.now()
      });
      break;
      
    case "getFocusModeStatus":
      sendResponse({ enabled: focusModeEnabled });
      break;
      
    case "getBlockedSites":
      sendResponse({ sites: blockedSites });
      break;
      
    case "addBlockedSite":
      const newSite = message.site.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
      if (!blockedSites.includes(newSite)) {
        blockedSites.push(newSite);
        chrome.storage.local.set({ blockedSites });
        console.log(`✅ Added ${newSite} to blocked list`);
        updateBlockingRules();
      }
      sendResponse({ success: true });
      break;
      
    case "removeBlockedSite":
      const siteToRemove = message.site.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
      blockedSites = blockedSites.filter(site => site !== siteToRemove);
      chrome.storage.local.set({ blockedSites });
      console.log(`✅ Removed ${siteToRemove} from blocked list`);
      updateBlockingRules();
      sendResponse({ success: true });
      break;
      
    case "toggleFocusMode":
      toggleFocusMode(message.enabled);
      sendResponse({ success: true });
      break;
      
    default:
      sendResponse({ error: "Unknown action" });
  }
  
  return true; // Keep message channel open for async response
});