# Deploy na VPS

## Padrao atual: Coolify (desde 2026-12-19)

O site roda no **Coolify** da VPS (app `faruk`, porta `127.0.0.1:8091`, nixpacks:
`npm install --prefix frontend && npm install` / `npm run build` / `node server.js`).
O Caddy publica `faruk.dev.br` e `www` e tambem serve `/fumei` pelo proprio app.

- Painel: https://coolify.faruk.dev.br
- Push na `main` deploya (webhook). Build roda no servidor, serializado (1 por vez).
- Envs no painel: `GMAIL_USER`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`,
  `GOOGLE_REFRESH_TOKEN`, `PORT`. Cofre: `C:\repo\secrets\projects\faruk.env`.
- Rollback: `systemctl start faruk` e trocar o vhost do Caddy de `8091` para `3000`.

## Legado: systemd `faruk.service`

`/opt/faruk` com `node server.js` na porta 3000. Mantido apenas como rollback;
`deploy.yml` do GitHub Actions ainda aponta para ele.
