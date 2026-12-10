# Vernadsky University Media Center

React 19 + TypeScript + Vite static SPA. The Bothost Dockerfile builds the site and serves the SPA on `0.0.0.0:$PORT` (default 8080). In Bothost, enable the custom Dockerfile and domain with internal port 8080.

The current admin panel stores data in browser localStorage/sessionStorage only; it is not a shared server-side CMS and does not collect visitor submissions centrally.