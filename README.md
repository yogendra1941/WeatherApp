# Weather Dashboard

Simple client-side weather dashboard using WeatherAPI (current.json).

## Setup

- Open `script.js` and set the `API_KEY` variable to your WeatherAPI key.
- By default the app is configured for Indian cities (default: Delhi).

## Run

You can open `index.html` directly in a browser, but for best results serve the folder with a simple HTTP server and then open the URL:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Usage

- Type a city or village (or pick from suggestions) and click **Search**.
- The app automatically appends ", India" when the country is not provided.
- If the API returns errors or the city isn't found, check the browser console for details.

## Files

- `index.html` — UI and suggestions datalist
- `script.js` — main logic; set `API_KEY` and default city here
- `style.css` — styles

## Troubleshooting

- If you see "City not found": verify the API key and quota in WeatherAPI dashboard, and check the console for the full error message.
- If icons or data don't appear, ensure the request URL uses `https://` and the API key is valid.

## Next steps / Suggestions

- Add more Indian villages to the datalist in `index.html`.
- Add geolocation to detect the user's city automatically.
- Improve UI/UX and mobile responsiveness.

---
If you want, I can add geolocation now or expand the city/village list.