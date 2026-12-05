---
description: Cola a configuração de um projeto Firebase (prod ou dev) no app
argument-hint: "prod|dev <cole aqui o bloco firebaseConfig do console>"
---
Esta é a configuração de um projeto Firebase, copiada do console: $ARGUMENTS

(O caminho normal nem passa por aqui: o `/aifa:last-day` e o `/aifa:ambiente dev` pegam a configuração sozinhos pelo terminal, com `npx firebase-tools apps:sdkconfig`. Este comando é para quando eu já copiei o bloco do console.)

1. Descubra o ambiente: **prod** ou **dev** (pelo que eu escrevi ou pelo `projectId`: termina em `-prod` ou `-dev`). Na dúvida, pergunte.
2. Se faltar algum valor, não invente: pegue pelo terminal: `npx firebase-tools apps:list WEB --project <id>` e `npx firebase-tools apps:sdkconfig WEB <appId> --project <id>`.
3. Grave em `.env.prod` ou `.env.dev`: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`. Ignore `measurementId`, `import` e `initializeApp`.
4. Se o resto não está pronto, siga o passo que falta: para o **prod**, o passo 3 do `/aifa:last-day` (o app lendo esses valores, `firebase.json`, `.firebaserc` com o apelido `prod`, `firestore.rules`, o script `publicar:prod`); para o **dev**, o passo 2 do `/aifa:ambiente dev` (apelido `dev` e o script `publicar:dev`).
5. Atualize a seção "## Ambientes" do `CLAUDE.md` se o ambiente é novo, e diga o próximo passo: `/aifa:publicar` (com dev, ele publica primeiro no dev).
