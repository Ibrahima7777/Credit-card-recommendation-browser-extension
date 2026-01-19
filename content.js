// Listen for messages from popup
chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
  if (message.type === 'GET_PAGE_INFO') {
    const isCheckout = checkIfCheckoutPage();
    const hostname = window.location.hostname.toLowerCase();
    const merchant = hostname.replace('www.', '').split('.')[0];
    
    sendResponse({
      isCheckout: isCheckout,
      merchant: merchant,
      url: window.location.href
    });
  }
  
  if (message.type === 'AUTOFILL_CARD') {
    const result = autofillPaymentForm(message.cardDetails);
    sendResponse(result);
  }
  
  return true;
});

function autofillPaymentForm(cardDetails) {
  // Common selectors for payment form fields
  const cardNumberSelectors = [
    'input[name*="cardnumber" i]',
    'input[name*="card-number" i]',
    'input[name*="card_number" i]',
    'input[id*="cardnumber" i]',
    'input[id*="card-number" i]',
    'input[autocomplete="cc-number"]',
    'input[data-testid*="card" i]',
    'input[placeholder*="card number" i]'
  ];
  
  const nameSelectors = [
    'input[name*="cardname" i]',
    'input[name*="card-name" i]',
    'input[name*="cardholder" i]',
    'input[name*="name" i][name*="card" i]',
    'input[autocomplete="cc-name"]',
    'input[placeholder*="name on card" i]',
    'input[placeholder*="cardholder" i]'
  ];
  
  const expirySelectors = [
    'input[name*="expir" i]',
    'input[name*="exp-date" i]',
    'input[name*="exp_date" i]',
    'input[autocomplete="cc-exp"]',
    'input[placeholder*="mm/yy" i]',
    'input[placeholder*="mm / yy" i]'
  ];
  
  const expMonthSelectors = [
    'input[name*="exp" i][name*="month" i]',
    'select[name*="exp" i][name*="month" i]',
    'input[autocomplete="cc-exp-month"]',
    'select[autocomplete="cc-exp-month"]'
  ];
  
  const expYearSelectors = [
    'input[name*="exp" i][name*="year" i]',
    'select[name*="exp" i][name*="year" i]',
    'input[autocomplete="cc-exp-year"]',
    'select[autocomplete="cc-exp-year"]'
  ];
  
  let filledFields = 0;
  
  // Helper function to find and fill a field
  function fillField(selectors, value) {
    for (const selector of selectors) {
      const field = document.querySelector(selector);
      if (field) {
        field.value = value;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
        filledFields++;
        return true;
      }
    }
    return false;
  }
  
  // Fill card number
  const cardNum = cardDetails.cardNumber.replace(/\s/g, '');
  fillField(cardNumberSelectors, cardNum);
  
  // Fill name on card
  fillField(nameSelectors, cardDetails.nameOnCard);
  
  // Try to fill expiration as single field first
  const expFilled = fillField(expirySelectors, cardDetails.expiration);
  
  // If that didn't work, try separate month/year fields
  if (!expFilled && cardDetails.expiration) {
    const parts = cardDetails.expiration.split('/');
    if (parts.length === 2) {
      const month = parts[0].trim();
      const year = parts[1].trim();
      
      fillField(expMonthSelectors, month);
      fillField(expYearSelectors, year.length === 2 ? '20' + year : year);
    }
  }
  
  if (filledFields > 0) {
    return { success: true, filledFields: filledFields };
  } else {
    return { success: false, error: 'Could not find payment form fields.' };
  }
}

console.log("CardPick content script loaded");
function checkIfCheckoutPage() {
  const url = window.location.href.toLowerCase();
  console.log("Checking URL:", url);
  const checkoutPatterns = [
    'checkout',
    'payment',
    'cart',
    'order',
    'purchase'
  ];
  
  for (let i = 0; i < checkoutPatterns.length; i++) {
    if (url.includes(checkoutPatterns[i])) {
      return true;
    }
  }
  console.log("No patterns matched");
  return false;
}

function showRecommendationBanner(recommendation) {
  console.log("Attempting to show banner");
  if (document.getElementById('cardpick-banner')) {
    return;
  }
  
  const banner = document.createElement('div');
  banner.id = 'cardpick-banner';
  
  banner.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      background: white;
      border: 2px solid #4F46E5;
      border-radius: 8px;
      padding: 16px;
      z-index: 999999;
      font-family: sans-serif;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      max-width: 300px;
    ">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <strong style="color: #4F46E5;">💳 CardPick</strong>
        <button id="cardpick-close" style="
          background: none;
          border: none;
          font-size: 18px;
          cursor: pointer;
          padding: 0;
          line-height: 1;
        ">×</button>
      </div>
      <div style="margin-top: 8px;">
        Use your <strong>${recommendation.cardName}</strong> here for ${recommendation.rewardRate}x points!
      </div>
    </div>
  `;
  
  document.body.appendChild(banner);
  
  // Now we need to make the close button work
  const closeButton = document.getElementById('cardpick-close');
  closeButton.addEventListener('click', function() {
    banner.remove();
  });
}

// Run our logic
if (checkIfCheckoutPage()) {
  // Extract merchant from hostname
  const hostname = window.location.hostname.toLowerCase();
  const merchant = hostname.replace('www.', '').split('.')[0];
  
  console.log("Detected merchant:", merchant);
  
  // Ask background script for recommendation
  chrome.runtime.sendMessage(
    { type: 'GET_RECOMMENDATION', merchant: merchant },
    function(response) {
      console.log("Got response:", response);
      showRecommendationBanner(response);
    }
  );
}