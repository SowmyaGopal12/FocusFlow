document.addEventListener('DOMContentLoaded', function() {
  const focusToggle = document.getElementById('focusToggle');
  const focusStatus = document.getElementById('focusStatus');
  const blockedCount = document.getElementById('blockedCount');
  const focusTime = document.getElementById('focusTime');
  const openDashboard = document.getElementById('openDashboard');
  const settings = document.getElementById('settings');
  
  // Load initial state
  chrome.runtime.sendMessage({ action: 'getFocusModeStatus' }, (response) => {
    if (response.enabled) {
      focusToggle.checked = true;
      focusStatus.textContent = 'ON';
      focusStatus.className = 'toggle-status';
    } else {
      focusToggle.checked = false;
      focusStatus.textContent = 'OFF';
      focusStatus.className = 'toggle-status off';
    }
  });
  
  // Load stats
  chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
    if (response) {
      blockedCount.textContent = response.blockedSitesCount || 0;
      
      // Convert ms to hours
      const hours = Math.floor(response.totalTimeMs / 3600000);
      focusTime.textContent = `${hours}h`;
    }
  });
  
  // Load blocked sites count
  chrome.runtime.sendMessage({ action: 'getBlockedSites' }, (response) => {
    if (response) {
      blockedCount.textContent = response.sites.length;
    }
  });
  
  // Toggle focus mode
  focusToggle.addEventListener('change', function() {
    const enabled = this.checked;
    
    chrome.runtime.sendMessage({
      action: 'toggleFocusMode',
      enabled: enabled
    }, (response) => {
      if (response.success) {
        focusStatus.textContent = enabled ? 'ON' : 'OFF';
        focusStatus.className = enabled ? 'toggle-status' : 'toggle-status off';
      } else {
        // Revert toggle if failed
        this.checked = !enabled;
      }
    });
  });
  
  // Open dashboard
  openDashboard.addEventListener('click', function() {
    chrome.tabs.create({ url: 'http://localhost:8080' });
  });
  
  // Open settings
  settings.addEventListener('click', function() {
    chrome.tabs.create({ url: 'http://localhost:8080/dashboard' });
  });
});