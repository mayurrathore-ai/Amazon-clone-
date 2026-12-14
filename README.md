# Amazon Clone (Frontend)

A front-end-only e-commerce demo built with **HTML, CSS and vanilla JavaScript**. No frameworks, no build step.

## Features
- Sticky header with category filter and live product search
- Auto-rotating hero banner with shop-by-category buttons
- Responsive product grid with ratings, prices and discounts
- Slide-out shopping cart with quantity controls and subtotal
- Cart saved in `localStorage`, so it survives a refresh
- Keyboard friendly (Esc closes the cart) and mobile responsive

## Project structure
```
amazon-clone/
├── index.html
├── css/style.css
├── js/
│   ├── data.js   # products and banners
│   └── app.js    # search, cart, slider logic
├── README.md
├── LICENSE
└── .gitignore
```

## Run locally
Open `index.html` in a browser, or serve the folder:
```bash
npx serve .
```

## Deploy on GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, pick the `main` branch and `/ (root)`, then save.

## Customise
Edit `js/data.js` to add products. Each item needs `id`, `name`, `cat`, `price`, `old`, `rating`, `reviews` and `emoji`.

## Disclaimer
Educational project. Not affiliated with or endorsed by Amazon.

## License
MIT
