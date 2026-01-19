document.getElementById('settings-link').addEventListener('click', function(e) {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});

// Get the current tab and check if we're on a checkout page
chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
  const tab = tabs[0];
  
  // Send message to content script to get page info
  chrome.tabs.sendMessage(tab.id, { type: 'GET_PAGE_INFO' }, function(response) {
    if (chrome.runtime.lastError || !response) {
      showNoCheckout();
      return;
    }
    
    if (!response.isCheckout) {
      showNoCheckout();
      return;
    }
    
    // We're on a checkout page, get recommendation
    getRecommendation(response.merchant);
  });
});

function showNoCheckout() {
  document.getElementById('content').innerHTML = `
    <div class="no-checkout">
      <p>Navigate to a checkout page to get a card recommendation.</p>
    </div>
  `;
}

function getRecommendation(merchant) {
  chrome.runtime.sendMessage({ type: 'GET_RECOMMENDATION', merchant: merchant }, function(response) {
    if (!response || response.noCards) {
      document.getElementById('content').innerHTML = `
        <div class="no-checkout">
          <p>No cards set up yet.</p>
          <p>Add your cards in Settings.</p>
        </div>
      `;
      return;
    }
    
    showRecommendation(merchant, response);
  });
}

function showRecommendation(merchant, recommendation) {
  document.getElementById('content').innerHTML = `
    <div class="merchant">Shopping at <strong>${merchant}</strong></div>
    <div class="category">${recommendation.category}</div>
    
    <div class="recommendation">
      <div class="card-name">${recommendation.cardName}</div>
      <div class="reward-rate">${recommendation.rewardRate}x points on this purchase</div>
    </div>
    
    <button class="autofill-btn" id="autofill-btn">Autofill This Card</button>
    <div class="status" id="status"></div>
  `;
  
  document.getElementById('autofill-btn').addEventListener('click', function() {
    autofillCard(recommendation.cardId);
  });
}

function autofillCard(cardId) {
  const statusEl = document.getElementById('status');
  const btn = document.getElementById('autofill-btn');
  
  btn.disabled = true;
  statusEl.textContent = 'Filling...';
  
  // Get the card details from storage
  chrome.storage.local.get('userCardsWithDetails', function(result) {
    const cards = result.userCardsWithDetails || [];
    const card = cards.find(c => c.cardId === cardId);
    
    if (!card || !card.cardNumber) {
      statusEl.textContent = 'No card details saved. Add them in Settings.';
      statusEl.classList.add('error');
      btn.disabled = false;
      return;
    }
    
    // Send the card details to the content script to fill the form
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {
        type: 'AUTOFILL_CARD',
        cardDetails: {
          nameOnCard: card.nameOnCard,
          cardNumber: card.cardNumber,
          expiration: card.expiration
        }
      }, function(response) {
        if (response && response.success) {
          statusEl.textContent = 'Card filled! Enter your CVV to complete.';
          btn.disabled = false;
        } else {
          statusEl.textContent = response?.error || 'Could not find payment fields.';
          statusEl.classList.add('error');
          btn.disabled = false;
        }
      });
    });
  });
}