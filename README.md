# Portfolio — Anu L Sasidharan

> **AI Product Engineer & GenAI Solutions Architect**

A single-page portfolio application built with **React 18 + Vite 5 + Tailwind CSS**, containerised with a **multi-stage Docker build** and served by **nginx**.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Folder Structure](#folder-structure)
3. [Component Architecture](#component-architecture)
4. [Data & Render Flow](#data--render-flow)
5. [Build Pipeline](#build-pipeline)
6. [Docker Architecture](#docker-architecture)
7. [Docker Networking](#docker-networking)
8. [Running Locally](#running-locally)

---

## Tech Stack

| Layer          | Technology                  | Version      |
|----------------|-----------------------------|--------------|
| UI Library     | React                       | 18.x         |
| Bundler        | Vite                        | 5.x          |
| Styling        | Tailwind CSS                | 3.x          |
| CSS Processor  | PostCSS + autoprefixer      | 8.x          |
| Language       | JavaScript (JSX)            | ES2022+      |
| Container      | Docker multi-stage build    | —            |
| Base (build)   | node:20-alpine              | 20-alpine    |
| Base (serve)   | nginx:stable-alpine         | stable       |

---

## Folder Structure

```
portfolio/
├── index.html               # HTML entry point (mounts #root)
├── package.json             # Dependencies & npm scripts
├── vite.config.js           # Vite bundler configuration
├── tailwind.config.js       # Tailwind CSS theme & content paths
├── postcss.config.js        # PostCSS (autoprefixer) configuration
├── Dockerfile               # Multi-stage Docker build
├── public/
│   └── vite.svg             # Static public assets
└── src/
    ├── main.jsx             # React DOM entry — mounts <App />
    ├── App.jsx              # Root component — composes all sections
    ├── index.css            # Global Tailwind directives & base styles
    └── components/
        ├── Navbar.jsx       # Fixed top navigation bar
        ├── Hero.jsx         # Landing / hero section
        ├── About.jsx        # About me section
        ├── Skills.jsx       # Technical skills grid
        ├── Experience.jsx   # Work experience timeline
        ├── Projects.jsx     # Featured projects cards
        ├── Contact.jsx      # Contact form / links
        └── Footer.jsx       # Page footer
```

---

## Component Architecture

```mermaid
graph TD
    A["index.html\n#root"] --> B["main.jsx\nReactDOM.createRoot"]
    B --> C["App.jsx"]

    C --> N["Navbar"]
    C --> H["Hero"]
    C --> AB["About"]
    C --> SK["Skills"]
    C --> EX["Experience"]
    C --> PR["Projects"]
    C --> CT["Contact"]
    C --> FT["Footer"]

    style A fill:#1e293b,color:#f8fafc,stroke:#475569
    style B fill:#1e293b,color:#f8fafc,stroke:#475569
    style C fill:#4f46e5,color:#fff,stroke:#4338ca
    style N  fill:#0f172a,color:#a5b4fc,stroke:#334155
    style H  fill:#0f172a,color:#a5b4fc,stroke:#334155
    style AB fill:#0f172a,color:#a5b4fc,stroke:#334155
    style SK fill:#0f172a,color:#a5b4fc,stroke:#334155
    style EX fill:#0f172a,color:#a5b4fc,stroke:#334155
    style PR fill:#0f172a,color:#a5b4fc,stroke:#334155
    style CT fill:#0f172a,color:#a5b4fc,stroke:#334155
    style FT fill:#0f172a,color:#a5b4fc,stroke:#334155
```

---

## Data & Render Flow

```mermaid
sequenceDiagram
    participant Browser
    participant nginx
    participant React
    participant Component

    Browser->>nginx: GET /
    nginx-->>Browser: index.html + hashed JS/CSS bundles

    Browser->>React: Loads main.jsx (entry)
    React->>React: ReactDOM.createRoot("#root")
    React->>React: Render <App />
    React->>Component: Mount Navbar, Hero, About…
    Component-->>Browser: Painted DOM sections

    Browser->>nginx: GET /some-route (direct URL)
    nginx-->>Browser: index.html (try_files fallback)
    Browser->>React: Client-side router handles route
```

---

## Build Pipeline

```mermaid
flowchart LR
    SRC["src/\nJSX + CSS"] --> VITE["Vite 5\nbundler"]
    HTML["index.html"] --> VITE
    TW["Tailwind CSS\nPostCSS"] --> VITE
    VITE --> DIST["dist/\nstatic assets\n(hashed filenames)"]

    style SRC  fill:#1e293b,color:#f8fafc,stroke:#475569
    style HTML fill:#1e293b,color:#f8fafc,stroke:#475569
    style TW   fill:#1e293b,color:#f8fafc,stroke:#475569
    style VITE fill:#4f46e5,color:#fff,stroke:#4338ca
    style DIST fill:#059669,color:#fff,stroke:#047857
```

---

## Docker Architecture

The image uses a **multi-stage build** to keep the final runtime image ~25 MB by discarding all Node.js build tooling.

```mermaid
flowchart TB
    subgraph Stage1["Stage 1 — builder (node:20-alpine)"]
        direction TB
        S1A["COPY package.json"] --> S1B["npm ci\n(install deps)"]
        S1B --> S1C["COPY source code"]
        S1C --> S1D["npm run build\n→ /app/dist"]
    end

    subgraph Stage2["Stage 2 — runtime (nginx:stable-alpine)"]
        direction TB
        S2A["COPY --from=builder\n/app/dist → /usr/share/nginx/html"]
        S2B["Custom nginx.conf\n(try_files SPA fallback)"]
        S2C["EXPOSE 80\nnginx -g 'daemon off'"]
        S2A --> S2B --> S2C
    end

    Stage1 -->|"dist/ artifacts only\n(no node_modules)"| Stage2

    style Stage1 fill:#1e293b,color:#f8fafc,stroke:#475569
    style Stage2 fill:#0c4a6e,color:#f8fafc,stroke:#0369a1
    style S1D fill:#4f46e5,color:#fff,stroke:#4338ca
    style S2C fill:#059669,color:#fff,stroke:#047857
```

### Image size comparison

| Layer       | Base image              | Approximate size |
|-------------|-------------------------|-----------------|
| Builder     | `node:20-alpine`        | ~180 MB          |
| **Runtime** | `nginx:stable-alpine`   | **~25 MB**       |

---

## Docker Networking

```mermaid
flowchart LR
    subgraph Host["Host Machine"]
        Browser["Browser\nlocalhost:8080"]
    end

    subgraph DockerBridge["Docker Bridge Network (bridge)"]
        subgraph Container["portfolio container"]
            NGINX["nginx\n:80 (internal)"]
            STATIC["Static files\n/usr/share/nginx/html"]
            NGINX --> STATIC
        end
    end

    Browser -->|"HTTP\nhost:8080 → container:80\n(-p 8080:80)"| NGINX

    style Host         fill:#1e293b,color:#f8fafc,stroke:#475569
    style DockerBridge fill:#0c4a6e,color:#f8fafc,stroke:#0369a1
    style Container    fill:#164e63,color:#f8fafc,stroke:#0891b2
    style Browser      fill:#4f46e5,color:#fff,stroke:#4338ca
    style NGINX        fill:#059669,color:#fff,stroke:#047857
    style STATIC       fill:#0f172a,color:#a5b4fc,stroke:#334155
```

### Port mapping

| Host port | Container port | Protocol | Description         |
|-----------|----------------|----------|---------------------|
| `8080`    | `80`           | TCP/HTTP | nginx static server |

---

## Running Locally

### Dev server

```bash
npm install
npm run dev        # http://localhost:5173
```

### Docker

```bash
# Build the image
docker build -t portfolio .

# Run (detached, auto-restart)
docker run -d -p 8080:80 --name portfolio --restart unless-stopped portfolio

# View logs
docker logs -f portfolio

# Stop & remove
docker stop portfolio && docker rm portfolio
```

Open [http://localhost:8080](http://localhost:8080) after running the container.
