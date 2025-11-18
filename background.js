// Background Service Worker for LinkedIn Focus Mode

 

// Initialize extension on install

chrome.runtime.onInstalled.addListener(function(details) {

    if (details.reason === 'install') {
  
      // Set default settings
  
      chrome.storage.sync.set({
  
        enabled: true
  
      }, function() {
  
        console.log('LinkedIn Focus Mode installed with default settings');
  
      });
  
   
  
      // Open welcome page or instructions
  
      chrome.tabs.create({
  
        url: 'https://www.linkedin.com/feed/'
  
      });
  
    } else if (details.reason === 'update') {
  
      console.log('LinkedIn Focus Mode updated to version ' + chrome.runtime.getManifest().version);
  
    }
  
  });
  
   
  
  // Handle extension icon click
  
  chrome.action.onClicked.addListener(function(tab) {
  
    // This will open the popup, no additional action needed
  
  });
  
   
  
  // Listen for tab updates to inject content script if needed
  
  chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
  
    if (changeInfo.status === 'complete' && tab.url && tab.url.includes('linkedin.com')) {
  
      // Ensure content script is injected
  
      chrome.storage.sync.get(['enabled'], function(result) {
  
        if (result.enabled !== false) {
  
          console.log('LinkedIn page loaded with Focus Mode enabled');
  
        }
  
      });
  
    }
  
  });
  
   
  
  // Handle messages from content script or popup
  
  chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  
    if (request.action === 'getStatus') {
  
      chrome.storage.sync.get(['enabled'], function(result) {
  
        sendResponse({ enabled: result.enabled !== false });
  
      });
  
      return true; // Required for async response
  
    }
  
  });
  
   
  
  // Update badge based on state
  
  chrome.storage.onChanged.addListener(function(changes, namespace) {
  
    if (changes.enabled) {
  
      updateBadge(changes.enabled.newValue);
  
    }
  
  });
  
   
  
  function updateBadge(enabled) {
  
    if (enabled) {
  
      chrome.action.setBadgeText({ text: 'ON' });
  
      chrome.action.setBadgeBackgroundColor({ color: '#0a66c2' });
  
    } else {
  
      chrome.action.setBadgeText({ text: 'OFF' });
  
      chrome.action.setBadgeBackgroundColor({ color: '#999' });
  
    }
  
  }
  
   
  
  // Set initial badge
  
  chrome.storage.sync.get(['enabled'], function(result) {
  
    updateBadge(result.enabled !== false);
  
  });