# DNA Subway — Front-End Application Documentation

The front-end user interface for **DNA Subway** is built with React. It provides intuitive visual tracks, interactive sequence manipulation interfaces, barcoding dashboards, and data visualization tools for educational and research genomics workflows.

---

## 1. Tech Stack & Architecture

* **UI Framework:** React
* **Styling & CSS:** Tailwind CSS / Modular CSS Pipeline
* **Build & Export Tooling:** React Build Tools / Next.js static export
* **Static Web Server:** `serve` (Node.js) or any standard web server (Apache / Nginx)

---

## 2. Development & Build Setup

### Prerequisites
* **Node.js:** `v16.x` or `v18.x` recommended
* **npm:** `v8.x` or higher

### Installation

Install project dependencies:
```bash
npm install
```

If resetting clean dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Development Execution

1. Start the CSS watcher (if using standalone compilation):
   ```bash
   npm run watch:css
   ```

2. Launch local development web server:
   ```bash
   npm run start
   ```

---

## 3. Production Build & Serving

### Step 1: Compile Production Build
Generate optimized static production assets:
```bash
npm run build
```
This builds static web artifacts into the output directory (e.g., `./out`).

### Step 2: Serve Static Build
Serve the compiled static directory locally or within an isolated application container:
```bash
npx serve -s out -p 3002
```

---

## 4. Production Web Server & Reverse Proxy Architecture

In a production environment, an upstream web proxy (such as Apache or Nginx) routes public traffic between the React front-end static application and the Django back-end REST API.

### URL Routing Architecture
* `/` -> Front-End React static application (served from port `3002` or static web root)
* `/backend/` -> Back-End Django API application (served from port `8007`)

### Example Apache Reverse Proxy Configuration

To expose both services cleanly under a single domain without CORS issues, configure Apache VirtualHost rules as follows:

```apache
<VirtualHost *:80>
    ServerName dnasubway.example.org

    # Enable Proxy engine
    ProxyEngine On
    ProxyPreserveHost On

    # Route Back-End API Requests
    ProxyPass /backend/ http://127.0.0.1:8007/
    ProxyPassReverse /backend/ http://127.0.0.1:8007/

    # Route Front-End Web Requests
    ProxyPass / http://127.0.0.1:3002/
    ProxyPassReverse / http://127.0.0.1:3002/
</VirtualHost>
```

---

## 5. Process Management

For production persistence, manage the front-end serving process (`npx serve -s out -p 3002`) using a process supervisor like systemd or PM2 to ensure automatically restarted background execution.

## Built off of Falcon, a theme by ThemeWagon team.

---

Get the figma design file here:
[https://www.figma.com/file/LY0XwD9d5q1SnftX6GINKR/Falcon-React-Distributed-(v4.5.0)](<https://www.figma.com/file/LY0XwD9d5q1SnftX6GINKR/Falcon-React-Distributed-(v4.5.0)>)
