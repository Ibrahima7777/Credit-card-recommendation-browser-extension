# CardPick

A Chrome browser extension that recommends the best credit card to use at checkout based on reward categories and your personal card portfolio.

## Features

- **Smart Card Recommendations**: Automatically detects when you're on a checkout page and recommends the optimal credit card based on merchant category
- **Extensive Card Database**: Includes 30+ popular credit cards with accurate reward rates from major issuers (Chase, American Express, Capital One, Citi, Discover, Bank of America, Wells Fargo, US Bank)
- **350+ Merchant Mappings**: Recognizes hundreds of online merchants across categories including dining, grocery, travel, streaming, retail, and more
- **Personal Card Portfolio**: Select which cards you own and optionally store card details for quick reference
- **Real-time Notifications**: Shows a banner on checkout pages with the best card to use
- **Popup Interface**: Click the extension icon to see recommendations and card details

## How It Works

1. The extension detects when you navigate to a checkout page by analyzing the URL
2. It identifies the merchant from the website hostname
3. It looks up the merchant's spending category (dining, grocery, travel, etc.)
4. It compares reward rates across your selected cards for that category
5. It recommends the card with the highest reward rate

## Installation

### From Source (Developer Mode)

1. Clone this repository:
   ```
   git clone https://github.com/yourusername/cardpick-extension.git
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" in the top right corner

4. Click "Load unpacked" and select the `cardpick-extension` folder

5. The extension will appear in your toolbar

### Setup

1. Click the extension icon and select "Settings"
2. Check the credit cards you own
3. Optionally enter card details (name, number, expiration) for quick reference
4. Click "Save"

## Supported Card Issuers

- Chase (Sapphire Preferred, Sapphire Reserve, Freedom Flex, Freedom Unlimited)
- American Express (Gold, Platinum, Blue Cash Preferred, Blue Cash Everyday)
- Capital One (Venture X, Venture, Savor, SavorOne, Quicksilver)
- Citi (Double Cash, Custom Cash, Strata Premier)
- Discover (it Cash Back)
- Bank of America (Customized Cash, Unlimited Cash, Premium Rewards)
- Wells Fargo (Active Cash, Autograph)
- US Bank (Altitude Go, Cash+)
- And more including hotel and airline co-branded cards

## Supported Merchant Categories

- Dining and Food Delivery (DoorDash, UberEats, Grubhub, restaurants)
- Grocery and Grocery Delivery (Instacart, Whole Foods, supermarkets)
- Travel (airlines, hotels, booking sites, car rentals)
- Streaming Services (Netflix, Spotify, Disney+, etc.)
- Online Shopping (Amazon, eBay, Etsy)
- Retail (Target, Walmart, Best Buy, department stores)
- Drugstore/Pharmacy (CVS, Walgreens)
- Gas and EV Charging
- Home Improvement (Home Depot, Lowes, Wayfair)
- Entertainment (Ticketmaster, movie theaters, theme parks)
- Transit and Rideshare (Uber, Lyft)
- Fitness and Wellness

## Project Structure

```
cardpick-extension/
├── manifest.json      # Extension configuration
├── background.js      # Service worker with card database and recommendation logic
├── content.js         # Injected script for checkout detection and UI
├── popup.html         # Extension popup interface
├── popup.js           # Popup functionality
├── options.html       # Settings page
└── options.js         # Settings functionality
```

## Technical Details

### Manifest V3

This extension uses Chrome's Manifest V3, the latest extension platform with improved security and performance.

### Permissions

- `storage`: Save user's card selections and details locally
- `activeTab`: Access the current tab to detect checkout pages and show recommendations

### Data Storage

All card data is stored locally on your device using Chrome's storage API. No data is sent to external servers.

## Limitations

- **Iframe Payment Forms**: Many major retailers (Amazon, Target, etc.) use secure iframes for payment processing. The extension cannot autofill these forms due to browser security restrictions. The recommendation feature still works.
- **Merchant Recognition**: Some merchants may not be in the database. Unknown merchants default to recommending the card with the best base reward rate.
- **Rotating Categories**: Some cards (Chase Freedom Flex, Discover it) have quarterly rotating bonus categories. The database reflects current categories but requires manual updates.

## Future Improvements

- Add copy-to-clipboard functionality for card details
- Expand merchant database
- Add support for rotating category calendars
- Create browser extension for Firefox
- Add manual category selection for unrecognized merchants
- Display dollar value of rewards based on point valuations

## Privacy

CardPick is designed with privacy in mind:

- All data stays on your device
- No external API calls
- No analytics or tracking
- Open source code you can audit

## Disclaimer

This extension is for personal use to help optimize credit card rewards. The reward rates in the database are maintained manually and may not reflect the most current rates. Always verify reward rates with your card issuer.

Card details stored in this extension are kept in local browser storage and are not encrypted. Use at your own risk and never share your extension data with others.

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. Areas where help is appreciated:

- Adding new cards to the database
- Expanding merchant category mappings
- Improving checkout page detection
- UI/UX improvements

## Acknowledgments

Built as a learning project to understand Chrome extension development, including:

- Content scripts and page injection
- Background service workers
- Chrome storage API
- Cross-script messaging
- DOM manipulation
