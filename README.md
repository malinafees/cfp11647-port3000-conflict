# cfp11647-port3000-conflict

QA fixture for CFP-11647 multi-app port conflict.

- `package.json` `config.port` = 3000
- `server.js` hard-binds `0.0.0.0:3000` and ignores `process.env.PORT`
- Expected on a server whose first app already uses 3000: deploy/start fails with EADDRINUSE (or platform equivalent)
