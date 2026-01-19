console.log("CardPick background script loaded");

// Card rewards database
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

// Point valuations (cents per point)
const POINT_VALUES = {
  'UR': 2.0,              // Chase Ultimate Rewards
  'MR': 2.0,              // Amex Membership Rewards
  'TYP': 1.8,             // Citi ThankYou Points
  'cashback': 1.0,        // Cash back (1 cent = 1 cent)
  'miles': 1.5,           // Capital One miles
  'points': 1.0,          // Generic points
  'marriott': 0.8,        // Marriott Bonvoy points
  'hilton': 0.5,          // Hilton Honors points
  'hyatt': 1.7,           // World of Hyatt points
  'united': 1.2,          // United MileagePlus
  'delta': 1.1,           // Delta SkyMiles
  'southwest': 1.3,       // Southwest Rapid Rewards
  'discount': 1.0         // Store discounts
};

// Map merchants to categories
const MERCHANT_CATEGORIES = {
  // ============================================
  // DINING & FOOD DELIVERY
  // ============================================
  'doordash': 'dining',
  'ubereats': 'dining',
  'grubhub': 'dining',
  'postmates': 'dining',
  'seamless': 'dining',
  'caviar': 'dining',
  'slice': 'dining',
  'hungryroot': 'dining',
  'factor': 'dining',
  'hellofresh': 'dining',
  'blueapron': 'dining',
  'homechef': 'dining',
  'greenchef': 'dining',
  'freshly': 'dining',
  'dailyharvest': 'dining',
  'sakara': 'dining',
  'thistle': 'dining',
  'tovala': 'dining',
  'cookunity': 'dining',
  'munchery': 'dining',
  'eat24': 'dining',
  'delivery': 'dining',
  'snackpass': 'dining',
  'ritual': 'dining',
  'toast': 'dining',
  'chownow': 'dining',
  'olo': 'dining',
  
  // Fast Food & Restaurant Chains (online ordering)
  'starbucks': 'dining',
  'mcdonalds': 'dining',
  'chipotle': 'dining',
  'dominos': 'dining',
  'pizzahut': 'dining',
  'papajohns': 'dining',
  'subway': 'dining',
  'tacobell': 'dining',
  'wendys': 'dining',
  'burgerking': 'dining',
  'chickfila': 'dining',
  'popeyes': 'dining',
  'dunkin': 'dining',
  'panera': 'dining',
  'sweetgreen': 'dining',
  'cava': 'dining',
  'shakeshack': 'dining',
  'fiveguys': 'dining',
  'jerseysmikes': 'dining',
  'jimmyjohns': 'dining',
  'firehouse': 'dining',
  'qdoba': 'dining',
  'moesouthwest': 'dining',
  'panda': 'dining',
  'peiwei': 'dining',
  'noodles': 'dining',
  'olivegarden': 'dining',
  'redlobster': 'dining',
  'outback': 'dining',
  'applebees': 'dining',
  'chilis': 'dining',
  'tgifridays': 'dining',
  'buffalowildwings': 'dining',
  'wingstop': 'dining',
  'dennys': 'dining',
  'ihop': 'dining',
  'crackerbarrel': 'dining',
  'cheesecakefactory': 'dining',
  
  // ============================================
  // GROCERY & GROCERY DELIVERY
  // ============================================
  'instacart': 'grocery',
  'freshdirect': 'grocery',
  'shipt': 'grocery',
  'peapod': 'grocery',
  'amazonpantry': 'grocery',
  'amazonfresh': 'grocery',
  'wholefoodsmarket': 'grocery',
  'wholefoods': 'grocery',
  'kroger': 'grocery',
  'safeway': 'grocery',
  'albertsons': 'grocery',
  'publix': 'grocery',
  'wegmans': 'grocery',
  'traderjoes': 'grocery',
  'aldi': 'grocery',
  'lidl': 'grocery',
  'foodlion': 'grocery',
  'giantfood': 'grocery',
  'stopandshop': 'grocery',
  'shaws': 'grocery',
  'hannaford': 'grocery',
  'harristeeter': 'grocery',
  'heb': 'grocery',
  'meijer': 'grocery',
  'winco': 'grocery',
  'sprouts': 'grocery',
  'thefreshmarket': 'grocery',
  'earthfare': 'grocery',
  'naturalgrocer': 'grocery',
  'vons': 'grocery',
  'ralphs': 'grocery',
  'smiths': 'grocery',
  'frys': 'grocery',
  'kingsooper': 'grocery',
  'marianos': 'grocery',
  'jewel': 'grocery',
  'acme': 'grocery',
  'bigy': 'grocery',
  'pricerite': 'grocery',
  'savemart': 'grocery',
  'luckys': 'grocery',
  'winn': 'grocery',
  'pigglywiggly': 'grocery',
  'ingles': 'grocery',
  'foodcity': 'grocery',
  'weismarkets': 'grocery',
  'gelsons': 'grocery',
  'bristolfarms': 'grocery',
  'erewhon': 'grocery',
  'thrive': 'grocery',
  'thrivemarket': 'grocery',
  'imperfectfoods': 'grocery',
  'misfitsmarket': 'grocery',
  'butcherbox': 'grocery',
  'crowdcow': 'grocery',
  'vitalchoice': 'grocery',
  
  // ============================================
  // TRAVEL - AIRLINES
  // ============================================
  'united': 'travel',
  'delta': 'travel',
  'aa': 'travel',
  'americanairlines': 'travel',
  'southwest': 'travel',
  'jetblue': 'travel',
  'alaskaair': 'travel',
  'spirit': 'travel',
  'frontier': 'travel',
  'allegiant': 'travel',
  'hawaiianair': 'travel',
  'suncountry': 'travel',
  'aircanada': 'travel',
  'westjet': 'travel',
  'britishairways': 'travel',
  'virgin': 'travel',
  'virginatlantic': 'travel',
  'lufthansa': 'travel',
  'airfrance': 'travel',
  'klm': 'travel',
  'emirates': 'travel',
  'qatar': 'travel',
  'qatarairways': 'travel',
  'singapore': 'travel',
  'singaporeair': 'travel',
  'ana': 'travel',
  'jal': 'travel',
  'cathay': 'travel',
  'cathaypacific': 'travel',
  'qantas': 'travel',
  'aerlingus': 'travel',
  'iberia': 'travel',
  'swiss': 'travel',
  'austrian': 'travel',
  'brussels': 'travel',
  'finnair': 'travel',
  'norwegian': 'travel',
  'icelandair': 'travel',
  'aeromexico': 'travel',
  'latam': 'travel',
  'avianca': 'travel',
  'copa': 'travel',
  
  // ============================================
  // TRAVEL - HOTELS
  // ============================================
  'marriott': 'travel',
  'bonvoy': 'travel',
  'hilton': 'travel',
  'hyatt': 'travel',
  'ihg': 'travel',
  'wyndham': 'travel',
  'choicehotels': 'travel',
  'bestwestern': 'travel',
  'radisson': 'travel',
  'accor': 'travel',
  'fourseasons': 'travel',
  'ritzcarlton': 'travel',
  'starwood': 'travel',
  'sheraton': 'travel',
  'westin': 'travel',
  'whotels': 'travel',
  'stregis': 'travel',
  'lemeridien': 'travel',
  'doubletree': 'travel',
  'hamptoninn': 'travel',
  'hiltongardeninn': 'travel',
  'embassysuites': 'travel',
  'conradhotels': 'travel',
  'waldorf': 'travel',
  'waldorfastoria': 'travel',
  'parkh': 'travel',
  'parkhyatt': 'travel',
  'andaz': 'travel',
  'grandhyatt': 'travel',
  'regency': 'travel',
  'fairmont': 'travel',
  'sofitel': 'travel',
  'kimptonhotels': 'travel',
  'intercontinental': 'travel',
  'crowneplaza': 'travel',
  'holidayinn': 'travel',
  'holidayinnexpress': 'travel',
  'staybridge': 'travel',
  'candlewood': 'travel',
  'laquinta': 'travel',
  'motel6': 'travel',
  'redroofinn': 'travel',
  'extendedstay': 'travel',
  'drury': 'travel',
  'omni': 'travel',
  'loews': 'travel',
  'airbnb': 'travel',
  'vrbo': 'travel',
  'vacasa': 'travel',
  'sonder': 'travel',
  'getaway': 'travel',
  'hipcamp': 'travel',
  
  // ============================================
  // TRAVEL - BOOKING SITES
  // ============================================
  'expedia': 'travel',
  'hotels': 'travel',
  'booking': 'travel',
  'priceline': 'travel',
  'kayak': 'travel',
  'orbitz': 'travel',
  'travelocity': 'travel',
  'cheaptickets': 'travel',
  'hotwire': 'travel',
  'tripadvisor': 'travel',
  'trivago': 'travel',
  'agoda': 'travel',
  'trip': 'travel',
  'skyscanner': 'travel',
  'momondo': 'travel',
  'google': 'other', // Too broad, flights is just one product
  'hopper': 'travel',
  'scottscheapflights': 'travel',
  'secretflying': 'travel',
  'theflightdeal': 'travel',
  'kiwi': 'travel',
  
  // ============================================
  // TRAVEL - CAR RENTAL & RIDESHARE
  // ============================================
  'hertz': 'travel',
  'enterprise': 'travel',
  'avis': 'travel',
  'budget': 'travel',
  'national': 'travel',
  'alamo': 'travel',
  'dollar': 'travel',
  'thrifty': 'travel',
  'sixt': 'travel',
  'turo': 'travel',
  'getaround': 'travel',
  'zipcar': 'travel',
  'uber': 'transit',
  'lyft': 'transit',
  'via': 'transit',
  'curb': 'transit',
  'arro': 'transit',
  
  // ============================================
  // ONLINE SHOPPING / GENERAL RETAIL
  // ============================================
  'amazon': 'online_shopping',
  'ebay': 'online_shopping',
  'etsy': 'online_shopping',
  'shopify': 'online_shopping',
  'walmart': 'retail',
  'target': 'retail',
  'costco': 'wholesale',
  'samsclub': 'wholesale',
  'bjs': 'wholesale',
  'bestbuy': 'retail',
  'newegg': 'online_shopping',
  'bhphoto': 'online_shopping',
  'adorama': 'online_shopping',
  'macys': 'retail',
  'nordstrom': 'retail',
  'nordstromrack': 'retail',
  'bloomingdales': 'retail',
  'saks': 'retail',
  'saksfifthavenue': 'retail',
  'neimanmarcus': 'retail',
  'jcpenney': 'retail',
  'kohls': 'retail',
  'belk': 'retail',
  'dillards': 'retail',
  'tjmaxx': 'retail',
  'marshalls': 'retail',
  'homegoods': 'retail',
  'ross': 'retail',
  'burlington': 'retail',
  'oldnavy': 'retail',
  'gap': 'retail',
  'bananarepublic': 'retail',
  'athleta': 'retail',
  'zara': 'retail',
  'hm': 'retail',
  'uniqlo': 'retail',
  'forever21': 'retail',
  'asos': 'online_shopping',
  'shein': 'online_shopping',
  'fashionnova': 'online_shopping',
  'urbanoutfitters': 'retail',
  'anthropologie': 'retail',
  'freepeople': 'retail',
  'levis': 'retail',
  'nike': 'retail',
  'adidas': 'retail',
  'underarmour': 'retail',
  'lululemon': 'retail',
  'rei': 'retail',
  'dickssportinggoods': 'retail',
  'academy': 'retail',
  'footlocker': 'retail',
  'finishline': 'retail',
  'eastbay': 'retail',
  
  // ============================================
  // HOME IMPROVEMENT
  // ============================================
  'homedepot': 'home_improvement',
  'lowes': 'home_improvement',
  'menards': 'home_improvement',
  'acehardware': 'home_improvement',
  'truevalue': 'home_improvement',
  'tractorsupply': 'home_improvement',
  'build': 'home_improvement',
  'wayfair': 'home_improvement',
  'overstock': 'home_improvement',
  'ikea': 'home_improvement',
  'cb2': 'home_improvement',
  'crateandbarrel': 'home_improvement',
  'potterybarn': 'home_improvement',
  'westelm': 'home_improvement',
  'williams': 'home_improvement',
  'williamssonoma': 'home_improvement',
  'bedbathandbeyond': 'home_improvement',
  'pier1': 'home_improvement',
  'worldmarket': 'home_improvement',
  'zgallerie': 'home_improvement',
  'arhaus': 'home_improvement',
  'roomandboard': 'home_improvement',
  'article': 'home_improvement',
  'joybird': 'home_improvement',
  'allmodern': 'home_improvement',
  'burrow': 'home_improvement',
  'castlery': 'home_improvement',
  'floyd': 'home_improvement',
  
  // ============================================
  // STREAMING SERVICES
  // ============================================
  'netflix': 'streaming',
  'hulu': 'streaming',
  'disneyplus': 'streaming',
  'disney': 'streaming',
  'max': 'streaming',
  'hbomax': 'streaming',
  'hbo': 'streaming',
  'amazonprime': 'streaming',
  'primevideo': 'streaming',
  'appletv': 'streaming',
  'peacock': 'streaming',
  'paramount': 'streaming',
  'paramountplus': 'streaming',
  'showtime': 'streaming',
  'starz': 'streaming',
  'britbox': 'streaming',
  'acorn': 'streaming',
  'crunchyroll': 'streaming',
  'funimation': 'streaming',
  'curiositystream': 'streaming',
  'discoveryplus': 'streaming',
  'espnplus': 'streaming',
  'espn': 'streaming',
  'dazn': 'streaming',
  'fubo': 'streaming',
  'fubotv': 'streaming',
  'sling': 'streaming',
  'slingtv': 'streaming',
  'youtubetv': 'streaming',
  'youtube': 'streaming',
  'twitch': 'streaming',
  'spotify': 'streaming',
  'applemusic': 'streaming',
  'tidal': 'streaming',
  'pandora': 'streaming',
  'amazonmusic': 'streaming',
  'deezer': 'streaming',
  'soundcloud': 'streaming',
  'audible': 'streaming',
  'scribd': 'streaming',
  'kindle': 'streaming',
  'masterclass': 'streaming',
  'skillshare': 'streaming',
  'linkedin': 'streaming', // LinkedIn Learning
  'coursera': 'streaming',
  'udemy': 'streaming',
  
  // ============================================
  // DRUGSTORE / PHARMACY
  // ============================================
  'cvs': 'drugstore',
  'walgreens': 'drugstore',
  'riteaid': 'drugstore',
  'duanereade': 'drugstore',
  'capsule': 'drugstore',
  'alto': 'drugstore',
  'pillpack': 'drugstore',
  'amazon': 'online_shopping', // Amazon Pharmacy is part of Amazon
  'costcopharmacy': 'drugstore',
  'samsclubpharmacy': 'drugstore',
  'krogerpharmacy': 'drugstore',
  'publix': 'grocery', // Pharmacy inside grocery
  'heb': 'grocery',
  
  // ============================================
  // GAS & EV CHARGING (for completeness)
  // ============================================
  'shell': 'gas',
  'exxon': 'gas',
  'mobil': 'gas',
  'chevron': 'gas',
  'bp': 'gas',
  'marathon': 'gas',
  'phillips66': 'gas',
  'conocophillips': 'gas',
  'sunoco': 'gas',
  'valero': 'gas',
  'arco': 'gas',
  'speedway': 'gas',
  'caseys': 'gas',
  'kwiktrip': 'gas',
  'wawa': 'gas',
  'sheetz': 'gas',
  'bucees': 'gas',
  'racetrac': 'gas',
  'quicktrip': 'gas',
  'tesla': 'ev_charging',
  'chargepoint': 'ev_charging',
  'electrifyamerica': 'ev_charging',
  'evgo': 'ev_charging',
  'blink': 'ev_charging',
  
  // ============================================
  // ENTERTAINMENT & TICKETS
  // ============================================
  'ticketmaster': 'entertainment',
  'livenation': 'entertainment',
  'stubhub': 'entertainment',
  'seatgeek': 'entertainment',
  'vividseats': 'entertainment',
  'axs': 'entertainment',
  'eventbrite': 'entertainment',
  'fandango': 'entertainment',
  'atomtickets': 'entertainment',
  'amctheatres': 'entertainment',
  'regal': 'entertainment',
  'cinemark': 'entertainment',
  'alamo': 'entertainment', // Alamo Drafthouse
  'disneyworld': 'entertainment',
  'disneyland': 'entertainment',
  'universalstudios': 'entertainment',
  'universal': 'entertainment',
  'sixflags': 'entertainment',
  'cedarfair': 'entertainment',
  'seaworld': 'entertainment',
  'legoland': 'entertainment',
  
  // ============================================
  // TELECOMMUNICATIONS
  // ============================================
  'verizon': 'phone',
  'att': 'phone',
  'tmobile': 'phone',
  'sprint': 'phone',
  'visible': 'phone',
  'mint': 'phone',
  'mintmobile': 'phone',
  'cricketwireless': 'phone',
  'boost': 'phone',
  'boostmobile': 'phone',
  'metro': 'phone',
  'usmobile': 'phone',
  'googlefi': 'phone',
  'xfinity': 'internet',
  'comcast': 'internet',
  'spectrum': 'internet',
  'cox': 'internet',
  'optimum': 'internet',
  'fios': 'internet',
  'frontier': 'internet',
  'centurylink': 'internet',
  'hughesnet': 'internet',
  'starlink': 'internet',
  
  // ============================================
  // FITNESS & WELLNESS
  // ============================================
  'peloton': 'fitness',
  'equinox': 'fitness',
  'soulcycle': 'fitness',
  'orangetheory': 'fitness',
  'planetfitness': 'fitness',
  'lafitness': 'fitness',
  '24hourfitness': 'fitness',
  'goldsgym': 'fitness',
  'anytimefitness': 'fitness',
  'crossfit': 'fitness',
  'barrys': 'fitness',
  'f45': 'fitness',
  'classpass': 'fitness',
  'mindbody': 'fitness',
  'headspace': 'fitness',
  'calm': 'fitness',
  'noom': 'fitness',
  'weightwatchers': 'fitness',
  'myfitnesspal': 'fitness'
};

// Listen for messages from content script
chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
  console.log("Background received message:", message);
  
  if (message.type === 'GET_RECOMMENDATION') {
    // Get user's cards from storage, then make recommendation
      chrome.storage.local.get('userCardsWithDetails', function(result) {
      const savedCards = result.userCardsWithDetails || [];
      const userCardIds = savedCards.map(card => card.cardId);
      console.log("User has these cards:", userCardIds);
      
      if (userCardIds.length === 0) {
        sendResponse({
          cardName: 'No cards set up',
          rewardRate: 0,
          category: 'unknown',
          noCards: true
        });
        return;
      }
      
      const recommendation = getRecommendation(message.merchant, userCardIds);
      sendResponse(recommendation);
    });
    
    return true; // Required for async response
  }
});

function getRecommendation(merchant, userCardIds) {
  console.log("Getting recommendation for:", merchant);
  
  const category = MERCHANT_CATEGORIES[merchant] || 'other';
  console.log("Merchant category:", category);
  
  let bestCard = null;
  let bestRate = 0;
  let bestCardId = null;
  
  for (let i = 0; i < userCardIds.length; i++) {
    const cardId = userCardIds[i];
    const card = CARD_DATABASE[cardId];
    
    if (!card) {
      console.log("Card not found in database:", cardId);
      continue;
    }
    
    const rate = card.categories[category] || card.baseRate;
    console.log(card.name, "gives", rate, "x for", category);
    
    if (rate > bestRate) {
        bestRate = rate;
        bestCard = card;
        bestCardId = cardId;
        }
  }
  
    return {
        cardId: bestCardId,
        cardName: bestCard.name,
        rewardRate: bestRate,
        category: category
    };
}