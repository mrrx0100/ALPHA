# Alpha Kingdom | مملكة ألفا
## Setup (free)
1. console.firebase.google.com: create a project, add a Web app, paste its config into `config.js`.
2. Authentication: enable Email/Password.
3. Firestore: create a database (production mode), paste `firestore.rules` into Rules, Publish.
4. Authentication > Add user: `mrx@alpha.app` with your strong password. Copy its UID.
5. Firestore: create collection `admins`, document ID = that UID (any field).
6. GitHub: upload all files, then Settings > Pages > deploy from the main branch.
7. Firebase Authentication > Settings > Authorized domains: add `YOURNAME.github.io`.
8. Sign in with `mrx@alpha.app` as the nickname, open Admin, set a code for each guild.

Never put passwords or guild codes in these files.
