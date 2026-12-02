---
description: Cola a configuração de um projeto Firebase (dev ou prod) no app
argument-hint: "dev|prod <cole aqui o bloco firebaseConfig do console>"
---
Esta é a configuração de um projeto Firebase, copiada do console: $ARGUMENTS

1. Descubra o ambiente: **dev** ou **prod** (pelo que eu escrevi ou pelo `projectId`: termina em `-dev` ou `-prod`). Na dúvida, pergunte.
2. Se faltar algum valor, não invente: me diga onde achar no console (engrenagem > Configurações do projeto > Seus apps > app Web > Config).
3. Grave em `.env.dev` ou `.env.prod`: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`. Ignore `measurementId`, `import` e `initializeApp`.
4. Se o app ainda não lê esses valores, ou se faltar `firebase.json`, `.firebaserc` (apelidos `dev` e `prod`), `firestore.rules` ou os scripts `publicar:dev` e `publicar:prod`, siga o passo 3 do `/aifa:last-day`.
5. Diga o próximo passo: `/aifa:publicar dev`.
