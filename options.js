const CARD_DATABASE = {
  // ============================================
  // CHASE CARDS
  // ============================================
  'chase-sapphire-preferred': {
    name: 'Chase Sapphire Preferred',
    issuer: 'Chase',
    annualFee: 95,
    baseRate: 1,
    pointType: 'UR',
    categories: {
      travel: 5,           // Through Chase Travel portal
      dining: 3,
      streaming: 3,
      online_shopping: 3,  // Online grocery stores (excluding Walmart/Target)
      grocery: 3           // Online grocery only
    }
  },
  'chase-sapphire-reserve': {
    name: 'Chase Sapphire Reserve',
    issuer: 'Chase',
    annualFee: 550,
    baseRate: 1,
    pointType: 'UR',
    categories: {
      travel: 5,           // Through Chase Travel portal (10x with The Edit)
      dining: 3,
      streaming: 3,
      online_shopping: 3
    }
  },
  'chase-freedom-flex': {
    name: 'Chase Freedom Flex',
    issuer: 'Chase',
    annualFee: 0,
    baseRate: 1,
    pointType: 'UR',
    categories: {
      travel: 5,           // Through Chase Travel portal
      dining: 3,           // Note: 7x in Q1 2026 with rotating bonus
      drugstore: 3
    }
  },
  'chase-freedom-unlimited': {
    name: 'Chase Freedom Unlimited',
    issuer: 'Chase',
    annualFee: 0,
    baseRate: 1.5,
    pointType: 'UR',
    categories: {
      travel: 5,           // Through Chase Travel portal
      dining: 3,
      drugstore: 3
    }
  },
  
  // ============================================
  // AMERICAN EXPRESS CARDS
  // ============================================
  'amex-gold': {
    name: 'American Express Gold',
    issuer: 'American Express',
    annualFee: 325,
    baseRate: 1,
    pointType: 'MR',
    categories: {
      dining: 4,
      grocery: 4           // Up to $25k/year at US supermarkets
    }
  },
  'amex-platinum': {
    name: 'American Express Platinum',
    issuer: 'American Express',
    annualFee: 695,
    baseRate: 1,
    pointType: 'MR',
    categories: {
      travel: 5,           // Flights booked directly or via Amex Travel
      hotel: 5             // Prepaid hotels via Amex Travel
    }
  },
  'amex-blue-cash-preferred': {
    name: 'Blue Cash Preferred',
    issuer: 'American Express',
    annualFee: 95,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      grocery: 6,          // Up to $6k/year at US supermarkets
      streaming: 6,
      transit: 3,
      gas: 3
    }
  },
  'amex-blue-cash-everyday': {
    name: 'Blue Cash Everyday',
    issuer: 'American Express',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      grocery: 3,          // Up to $6k/year at US supermarkets
      gas: 3,
      online_shopping: 3
    }
  },
  
  // ============================================
  // CAPITAL ONE CARDS
  // ============================================
  'capital-one-venture-x': {
    name: 'Capital One Venture X',
    issuer: 'Capital One',
    annualFee: 395,
    baseRate: 2,
    pointType: 'miles',
    categories: {
      travel: 10,          // Hotels/cars through Capital One Travel
      flight: 5            // Flights through Capital One Travel
    }
  },
  'capital-one-venture': {
    name: 'Capital One Venture',
    issuer: 'Capital One',
    annualFee: 95,
    baseRate: 2,
    pointType: 'miles',
    categories: {
      travel: 5            // Through Capital One Travel
    }
  },
  'capital-one-savor': {
    name: 'Capital One Savor',
    issuer: 'Capital One',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      dining: 3,
      grocery: 3,          // Excluding superstores like Walmart/Target
      entertainment: 3,
      streaming: 3,
      travel: 5            // Hotels/cars through Capital One Travel
    }
  },
  'capital-one-savor-one': {
    name: 'Capital One SavorOne',
    issuer: 'Capital One',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      dining: 3,
      grocery: 3,
      entertainment: 3,
      streaming: 3
    }
  },
  'capital-one-quicksilver': {
    name: 'Capital One Quicksilver',
    issuer: 'Capital One',
    annualFee: 0,
    baseRate: 1.5,
    pointType: 'cashback',
    categories: {}
  },
  
  // ============================================
  // CITI CARDS
  // ============================================
  'citi-double-cash': {
    name: 'Citi Double Cash',
    issuer: 'Citi',
    annualFee: 0,
    baseRate: 2,
    pointType: 'cashback',
    categories: {}
  },
  'citi-custom-cash': {
    name: 'Citi Custom Cash',
    issuer: 'Citi',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      // 5% on top category each month (up to $500)
      dining: 5,
      grocery: 5,
      gas: 5,
      travel: 5,
      transit: 5,
      streaming: 5,
      drugstore: 5,
      home_improvement: 5,
      fitness: 5
    }
  },
  'citi-strata-premier': {
    name: 'Citi Strata Premier',
    issuer: 'Citi',
    annualFee: 95,
    baseRate: 1,
    pointType: 'TYP',
    categories: {
      travel: 3,           // Air, hotels
      dining: 3,
      grocery: 3,
      gas: 3
    }
  },
  
  // ============================================
  // DISCOVER CARDS
  // ============================================
  'discover-it': {
    name: 'Discover it Cash Back',
    issuer: 'Discover',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      // Q1 2026: Grocery stores, Walgreens, CVS
      grocery: 5,
      drugstore: 5
    }
  },
  
  // ============================================
  // BANK OF AMERICA CARDS
  // ============================================
  'bofa-customized-cash': {
    name: 'Bank of America Customized Cash',
    issuer: 'Bank of America',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      // 3% on choice category (can change monthly)
      // Common choices: gas, online shopping, dining, travel, drugstores, home improvement
      gas: 3,
      online_shopping: 3,
      dining: 3,
      travel: 3,
      drugstore: 3,
      home_improvement: 3,
      grocery: 2,          // Always 2% on grocery/wholesale
      wholesale: 2
    }
  },
  'bofa-unlimited-cash': {
    name: 'Bank of America Unlimited Cash',
    issuer: 'Bank of America',
    annualFee: 0,
    baseRate: 1.5,
    pointType: 'cashback',
    categories: {}
  },
  'bofa-premium-rewards': {
    name: 'Bank of America Premium Rewards',
    issuer: 'Bank of America',
    annualFee: 95,
    baseRate: 1.5,
    pointType: 'points',
    categories: {
      travel: 2,
      dining: 2
    }
  },
  
  // ============================================
  // WELLS FARGO CARDS
  // ============================================
  'wells-fargo-active-cash': {
    name: 'Wells Fargo Active Cash',
    issuer: 'Wells Fargo',
    annualFee: 0,
    baseRate: 2,
    pointType: 'cashback',
    categories: {}
  },
  'wells-fargo-autograph': {
    name: 'Wells Fargo Autograph',
    issuer: 'Wells Fargo',
    annualFee: 0,
    baseRate: 1,
    pointType: 'points',
    categories: {
      dining: 3,
      travel: 3,
      gas: 3,
      transit: 3,
      streaming: 3,
      phone: 3
    }
  },
  
  // ============================================
  // US BANK CARDS
  // ============================================
  'us-bank-altitude-go': {
    name: 'US Bank Altitude Go',
    issuer: 'US Bank',
    annualFee: 0,
    baseRate: 1,
    pointType: 'points',
    categories: {
      dining: 4,
      grocery: 2,
      gas: 2,
      streaming: 2
    }
  },
  'us-bank-cash-plus': {
    name: 'US Bank Cash+',
    issuer: 'US Bank',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      // 5% on two categories you choose (up to $2k/quarter combined)
      // Options include: fast food, grocery, dining, gas, department stores, etc.
      grocery: 5,
      fast_food: 5,
      dining: 5,
      gas: 5,
      streaming: 5,
      utilities: 5
    }
  },
  
  // ============================================
  // SPECIALTY/STORE CARDS
  // ============================================
  'amazon-prime-visa': {
    name: 'Amazon Prime Visa',
    issuer: 'Chase',
    annualFee: 0,
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      amazon: 5,           // Amazon.com and Whole Foods
      grocery: 5,          // Whole Foods specifically
      dining: 2,
      gas: 2,
      transit: 2
    }
  },
  'costco-anywhere-visa': {
    name: 'Costco Anywhere Visa',
    issuer: 'Citi',
    annualFee: 0,          // Requires Costco membership
    baseRate: 1,
    pointType: 'cashback',
    categories: {
      gas: 4,              // Up to $7k/year
      travel: 3,
      dining: 3,
      wholesale: 2         // Costco purchases
    }
  },
  'target-redcard': {
    name: 'Target RedCard',
    issuer: 'Target',
    annualFee: 0,
    baseRate: 0,
    pointType: 'discount',
    categories: {
      target: 5            // 5% discount at Target
    }
  },
  
  // ============================================
  // BILT CARD
  // ============================================
  'bilt-mastercard': {
    name: 'Bilt Mastercard',
    issuer: 'Bilt',
    annualFee: 0,
    baseRate: 1,
    pointType: 'points',
    categories: {
      dining: 3,
      travel: 2,
      rent: 1              // Unique: earn points on rent
    }
  },
  
  // ============================================
  // HOTEL CARDS
  // ============================================
  'marriott-bonvoy-boundless': {
    name: 'Marriott Bonvoy Boundless',
    issuer: 'Chase',
    annualFee: 95,
    baseRate: 2,
    pointType: 'marriott',
    categories: {
      marriott: 6          // At Marriott properties
    }
  },
  'hilton-honors-amex': {
    name: 'Hilton Honors Amex',
    issuer: 'American Express',
    annualFee: 0,
    baseRate: 3,
    pointType: 'hilton',
    categories: {
      hilton: 7,           // At Hilton properties
      dining: 5,
      grocery: 5,
      gas: 5
    }
  },
  'world-of-hyatt': {
    name: 'World of Hyatt Credit Card',
    issuer: 'Chase',
    annualFee: 95,
    baseRate: 1,
    pointType: 'hyatt',
    categories: {
      hyatt: 4,            // At Hyatt properties
      dining: 2,
      fitness: 2,
      transit: 2
    }
  },
  
  // ============================================
  // AIRLINE CARDS
  // ============================================
  'united-explorer': {
    name: 'United Explorer Card',
    issuer: 'Chase',
    annualFee: 95,
    baseRate: 1,
    pointType: 'united',
    categories: {
      united: 2,           // United purchases
      dining: 2,
      hotel: 2
    }
  },
  'delta-skymiles-gold': {
    name: 'Delta SkyMiles Gold',
    issuer: 'American Express',
    annualFee: 150,
    baseRate: 1,
    pointType: 'delta',
    categories: {
      delta: 2,            // Delta purchases
      dining: 2,
      grocery: 2
    }
  },
  'southwest-rapid-rewards-plus': {
    name: 'Southwest Rapid Rewards Plus',
    issuer: 'Chase',
    annualFee: 69,
    baseRate: 1,
    pointType: 'southwest',
    categories: {
      southwest: 2,        // Southwest purchases
      hotel: 2,            // Through Rapid Rewards portal
      transit: 2
    }
  }
};


let userCards = [];

function buildCardList() {
  const container = document.getElementById('card-list');
  container.innerHTML = '';
  
  for (const cardId in CARD_DATABASE) {
    const card = CARD_DATABASE[cardId];
    
    const div = document.createElement('div');
    div.className = 'card-option';
    div.innerHTML = `
      <div class="card-header">
        <input type="checkbox" id="check-${cardId}" data-card-id="${cardId}">
        <label for="check-${cardId}">
          <span class="card-name">${card.name}</span>
          <span class="card-issuer">${card.issuer}</span>
        </label>
      </div>
      <div class="card-details" id="details-${cardId}" style="display: none;">
        <div class="input-group">
          <label>Name on Card</label>
          <input type="text" id="name-${cardId}" placeholder="JOHN DOE" autocomplete="off">
        </div>
        <div class="input-group">
          <label>Card Number</label>
          <input type="text" id="number-${cardId}" placeholder="1234 5678 9012 3456" maxlength="19" autocomplete="off">
        </div>
        <div class="input-row">
          <div class="input-group">
            <label>Expiration</label>
            <input type="text" id="exp-${cardId}" placeholder="MM/YY" maxlength="5" autocomplete="off">
          </div>
        </div>
      </div>
    `;
    
    container.appendChild(div);
    
    // Add event listener to checkbox
    const checkbox = div.querySelector(`#check-${cardId}`);
    checkbox.addEventListener('change', function() {
      const details = document.getElementById(`details-${cardId}`);
      if (this.checked) {
        details.style.display = 'block';
      } else {
        details.style.display = 'none';
      }
    });
    
    // Format card number as user types
    const numberInput = div.querySelector(`#number-${cardId}`);
    numberInput.addEventListener('input', function() {
      let value = this.value.replace(/\s/g, '').replace(/\D/g, '');
      let formatted = value.match(/.{1,4}/g)?.join(' ') || '';
      this.value = formatted;
    });
    
    // Format expiration as user types
    const expInput = div.querySelector(`#exp-${cardId}`);
    expInput.addEventListener('input', function() {
      let value = this.value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
      }
      this.value = value;
    });
  }
}

function saveCards() {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  const cardsToSave = [];
  
  checkboxes.forEach(function(checkbox) {
    if (checkbox.checked) {
      const cardId = checkbox.dataset.cardId;
      const name = document.getElementById(`name-${cardId}`).value;
      const number = document.getElementById(`number-${cardId}`).value;
      const exp = document.getElementById(`exp-${cardId}`).value;
      
      cardsToSave.push({
        cardId: cardId,
        nameOnCard: name,
        cardNumber: number,
        expiration: exp
      });
    }
  });
  
  console.log("Saving cards:", cardsToSave);
  
  chrome.storage.local.set({ userCardsWithDetails: cardsToSave }, function() {
    document.getElementById('status').textContent = 'Saved!';
    setTimeout(function() {
      document.getElementById('status').textContent = '';
    }, 2000);
  });
}

function loadSavedCards() {
  chrome.storage.local.get('userCardsWithDetails', function(result) {
    const savedCards = result.userCardsWithDetails || [];
    console.log("Loaded saved cards:", savedCards);
    
    savedCards.forEach(function(card) {
      const checkbox = document.getElementById(`check-${card.cardId}`);
      if (checkbox) {
        checkbox.checked = true;
        
        // Show the details section
        const details = document.getElementById(`details-${card.cardId}`);
        details.style.display = 'block';
        
        // Fill in the saved values
        document.getElementById(`name-${card.cardId}`).value = card.nameOnCard || '';
        document.getElementById(`number-${card.cardId}`).value = card.cardNumber || '';
        document.getElementById(`exp-${card.cardId}`).value = card.expiration || '';
      }
    });
  });
}

buildCardList();
loadSavedCards();
document.getElementById('save-btn').addEventListener('click', saveCards);