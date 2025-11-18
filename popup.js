// Popup Script for LinkedIn Focus Mode

 

document.addEventListener('DOMContentLoaded', function() {

    const toggle = document.getElementById('enableToggle');
  
   
  
    // Load current state
  
    chrome.storage.sync.get(['enabled'], function(result) {
  
      toggle.checked = result.enabled !== false; // Default to true
  
    });
  
   
  
    // Handle toggle change
  
    toggle.addEventListener('change', function() {
  
      const isEnabled = toggle.checked;
  
   
  
      // Save to storage
  
      chrome.storage.sync.set({ enabled: isEnabled }, function() {
  
        console.log('Focus mode is now ' + (isEnabled ? 'enabled' : 'disabled'));
  
      });
  
   
  
      // Send message to content script
  
      chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  
        if (tabs[0]) {
  
          chrome.tabs.sendMessage(tabs[0].id, {
  
            action: 'toggle',
  
            enabled: isEnabled
  
          }, function(response) {
  
            if (chrome.runtime.lastError) {
  
              console.log('Note: Extension will activate when you navigate to LinkedIn');
  
            }
  
          });
  
   
  
          // Reload the tab to apply changes immediately
  
          if (tabs[0].url && tabs[0].url.includes('linkedin.com')) {
  
            chrome.tabs.reload(tabs[0].id);
  
          }
  
        }
  
      });
  
    });
  
  });