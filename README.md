# CollabBoard landing (Next.js 14, React 18.3)

Alytics-style landing page with live presence: every visitor sees every other visitor's cursor, and the hero board is a real shared Excalidraw board.

The "What's next" section lists planning features that are in the works (task cards, owners and due dates, status lanes, milestones and timeline, export to PNG and PDF). They are marked Planned on the page; none of them are built yet.

## Run
    npm install --legacy-peer-deps
    cp .env.example .env.local
    npm run dev          # http://localhost:3000
    npm run build && npm start

React is pinned to 18.3. Excalidraw 0.17 crashes on React 19. Do not upgrade.

## Signaling (needed for the live demo)
y-webrtc needs a signaling server so browsers can find each other. The default public servers are free and flaky.
For launch, run your own:

    npm run signaling            # PORT=4444 by default, node ships inside y-webrtc

Put it behind nginx with TLS so it is wss://signal.yourdomain.com:

    server {
      server_name signal.yourdomain.com;
      location / { proxy_pass http://127.0.0.1:4444; proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade; proxy_set_header Connection "upgrade"; }
    }
    sudo certbot --nginx -d signal.yourdomain.com

Keep it alive with pm2 (`pm2 start npm --name signaling -- run signaling`). Then set `NEXT_PUBLIC_SIGNALING_URL=wss://signal.yourdomain.com` and rebuild (NEXT_PUBLIC vars are baked at build time).

If signaling is down the page still works: cursors and shared drawing just stay local, the hero board is still drawable alone.

## Deploy the site
Vercel (import repo, add the env var) or any Node host: `npm run build && npm start` behind nginx. Change NEXT_PUBLIC_ROOM to reset the shared board.

## Edit
- The hero's "App coming soon" pill is a status label. The live board demo is embedded on the page.
