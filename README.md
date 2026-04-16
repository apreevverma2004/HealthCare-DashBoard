# Healthcare Dashboard — Coalition Technologies FED Skills Test

## How to Run

**Requirements:** Node.js v18 or higher (no npm install needed — uses only built-in modules)

### Steps

1. Open a terminal in this folder
2. Run the proxy server:
   ```
   node proxy.js
   ```
3. Open your browser and go to:
   ```
   http://localhost:3000
   ```

The proxy fetches patient data from the Coalition Technologies API server-side, avoiding browser CORS restrictions.

## Files

| File | Description |
|------|-------------|
| `index.html` | Main dashboard UI — single page, all CSS & JS inline |
| `proxy.js` | Node.js proxy server — serves the HTML and forwards API requests |

## API

- **Endpoint:** `https://fedskillstest.coalitiontechnologies.workers.dev`
- **Auth:** Basic Auth (`coalition` / `skills-test`)
- **Patient displayed:** Jessica Taylor

## Stack

- Vanilla HTML / CSS / JavaScript
- Chart.js (blood pressure graph)
- Node.js built-in `http` / `https` (proxy, no dependencies)
