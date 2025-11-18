// LinkedIn Focus Mode - Content Script

// Blocks everything except: Profile, Post Button, Network, and Messages

 

(function() {

    'use strict';
  
   
  
    let isEnabled = true;
  
    let observer = null;
  
   
  
    // Load settings from storage
  
    chrome.storage.sync.get(['enabled'], function(result) {
  
      isEnabled = result.enabled !== false; // Default to true
  
      if (isEnabled) {
  
        init();
  
      }
  
    });
  
   
  
    // Listen for settings changes
  
    chrome.storage.onChanged.addListener(function(changes, namespace) {
  
      if (changes.enabled) {
  
        isEnabled = changes.enabled.newValue;
  
        if (isEnabled) {
  
          init();
  
        } else {
  
          cleanup();
  
        }
  
      }
  
    });
  
   
  
    function init() {
  
      // Apply blocking immediately
  
      applyBlocking();
  
   
  
      // Watch for dynamic content changes
  
      startObserver();
  
    }
  
   
  
    function cleanup() {
  
      if (observer) {
  
        observer.disconnect();
  
      }
  
      // Remove custom styles
  
      const styleElement = document.getElementById('linkedin-focus-mode-styles');
  
      if (styleElement) {
  
        styleElement.remove();
  
      }
  
    }
  
   
  
    function applyBlocking() {
  
      // Inject custom styles
  
      injectStyles();
  
   
  
      // Block elements
  
      blockElements();
  
    }
  
   
  
    function injectStyles() {
  
      // Remove existing style element if present
  
      const existingStyle = document.getElementById('linkedin-focus-mode-styles');
  
      if (existingStyle) {
  
        existingStyle.remove();
  
      }
  
   
  
      const style = document.createElement('style');
  
      style.id = 'linkedin-focus-mode-styles';
  
      style.textContent = `
  
        /* Hide the main feed except for the "Start a post" section */
  
        .scaffold-finite-scroll__content {
  
          display: none !important;
  
        }
  
   
  
        /* Hide individual feed posts but keep the post creation box */
  
        .feed-shared-update-v2,
  
        .feed-shared-news-module,
  
        .feed-shared-update-v2__description-wrapper,
  
        div[data-id^="urn:li:activity:"] {
  
          display: none !important;
  
        }
  
   
  
        /* Keep the "Start a post" box visible */
  
        .share-box-feed-entry__container,
  
        .artdeco-card.share-box-feed-entry,
  
        .share-box-feed-entry {
  
          display: block !important;
  
        }
  
   
  
        /* Hide Jobs section */
  
        a[href*="/jobs"],
  
        button[data-test-app-aware-link*="jobs"],
  
        nav a[href*="/jobs"],
  
        .global-nav__primary-link[href*="/jobs"],
  
        li.global-nav__primary-item:has(a[href*="/jobs"]) {
  
          display: none !important;
  
        }
  
   
  
        /* Hide Notifications */
  
        a[href*="/notifications"],
  
        button[data-test-app-aware-link*="notifications"],
  
        nav a[href*="/notifications"],
  
        .global-nav__primary-link[href*="/notifications"],
  
        li.global-nav__primary-item:has(a[href*="/notifications"]) {
  
          display: none !important;
  
        }
  
   
  
        /* Hide right sidebar (LinkedIn News, ads, etc.) */
  
        .scaffold-layout__aside,
  
        aside.scaffold-layout__aside,
  
        .news-module,
  
        .ad-banner-container,
  
        aside[role="complementary"] {
  
          display: none !important;
  
        }
  
   
  
        /* Hide left sidebar items except profile card */
  
        .scaffold-layout__list-detail-inner > .scaffold-layout__list,
  
        .feed-identity-module ~ * {
  
          display: none !important;
  
        }
  
   
  
        /* Keep profile card visible */
  
        .feed-identity-module {
  
          display: block !important;
  
        }
  
   
  
        /* Hide "Collaborative articles" and other widgets */
  
        .feed-follows-module,
  
        .feed-shared-news-module,
  
        aside.scaffold-layout__sidebar {
  
          display: none !important;
  
        }
  
   
  
        /* Hide Premium upsells */
  
        .premium-upsell-link,
  
        .premium-upsell-banner,
  
        a[href*="/premium"] {
  
          display: none !important;
  
        }
  
   
  
        /* Hide hashtag follows and suggestions */
  
        .follows-recommendation,
  
        .discovery-card {
  
          display: none !important;
  
        }
  
   
  
        /* Hide "People also viewed" and similar suggestions */
  
        .pv-profile-sticky-header-v2,
  
        aside section.artdeco-card {
  
          display: none !important;
  
        }
  
   
  
        /* Make sure these are visible: */
  
        /* 1. Profile link in nav */
  
        a[href*="/in/"],
  
        .global-nav__me-photo,
  
        li.global-nav__primary-item:has(a.global-nav__me-photo) {
  
          display: flex !important;
  
        }
  
   
  
        /* 2. Network/My Network */
  
        a[href*="/mynetwork"],
  
        .global-nav__primary-link[href*="/mynetwork"],
  
        li.global-nav__primary-item:has(a[href*="/mynetwork"]) {
  
          display: flex !important;
  
        }
  
   
  
        /* 3. Messaging */
  
        a[href*="/messaging"],
  
        .global-nav__primary-link[href*="/messaging"],
  
        li.global-nav__primary-item:has(a[href*="/messaging"]),
  
        .msg-overlay-list-bubble,
  
        aside.msg-overlay-list-bubble {
  
          display: flex !important;
  
        }
  
   
  
        /* 4. Home link (to access the post button) */
  
        a[href*="/feed"],
  
        .global-nav__primary-link[href="https://www.linkedin.com/feed/"],
  
        li.global-nav__primary-item:has(a[href*="/feed"]) {
  
          display: flex !important;
  
        }
  
   
  
        /* Hide Learning/Learning section */
  
        a[href*="/learning"],
  
        li.global-nav__primary-item:has(a[href*="/learning"]) {
  
          display: none !important;
  
        }
  
   
  
        /* Adjust main content width when sidebar is hidden */
  
        .scaffold-layout__main {
  
          max-width: 100% !important;
  
          margin: 0 auto !important;
  
        }
  
   
  
        /* Center the content */
  
        .scaffold-layout__row {
  
          justify-content: center !important;
  
        }
  
   
  
        /* Hide footer */
  
        footer.global-footer {
  
          display: none !important;
  
        }
  
   
  
        /* Show clear message when on feed */
  
        .feed-container-theme {
  
          position: relative;
  
        }
  
   
  
        /* Hide sorted by, view options on feed */
  
        .feed-shared-control-menu,
  
        .artdeco-dropdown__trigger {
  
          display: none !important;
  
        }
  
      `;
  
   
  
      (document.head || document.documentElement).appendChild(style);
  
    }
  
   
  
    function blockElements() {
  
      // Additional DOM-based blocking for elements that need JavaScript
  
   
  
      // Hide feed posts dynamically
  
      const feedPosts = document.querySelectorAll('.feed-shared-update-v2');
  
      feedPosts.forEach(post => {
  
        post.style.display = 'none';
  
      });
  
   
  
      // Hide sidebar ads
  
      const ads = document.querySelectorAll('.ad-banner-container, aside[role="complementary"]');
  
      ads.forEach(ad => {
  
        ad.style.display = 'none';
  
      });
  
   
  
      // Hide jobs cards
  
      const jobsCards = document.querySelectorAll('[data-test-app-aware-link*="jobs"]');
  
      jobsCards.forEach(card => {
  
        card.style.display = 'none';
  
      });
  
    }
  
   
  
    function startObserver() {
  
      // Create a MutationObserver to watch for dynamically added content
  
      observer = new MutationObserver(function(mutations) {
  
        // Re-apply blocking when DOM changes
  
        blockElements();
  
      });
  
   
  
      // Start observing
  
      observer.observe(document.body, {
  
        childList: true,
  
        subtree: true
  
      });
  
    }
  
   
  
    // Handle messages from popup
  
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  
      if (request.action === 'toggle') {
  
        isEnabled = request.enabled;
  
        if (isEnabled) {
  
          init();
  
        } else {
  
          cleanup();
  
        }
  
        sendResponse({ success: true });
  
      }
  
    });
  
   
  
  })();