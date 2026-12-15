FROM node:22-alpine
WORKDIR /app
COPY server.mjs billing.mjs limits.mjs index.html manifest.webmanifest sw.js icon-192.png icon-512.png ./
USER node
ENV HOST=0.0.0.0 PORT=8080
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/health').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"
CMD ["node","server.mjs"]
