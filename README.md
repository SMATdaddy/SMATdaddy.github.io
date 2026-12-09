# smatdaddy.github.io

Static site on GitHub Pages. No data is stored here.

- `/.well-known/apple-app-site-association`: lets Scent Inventory's QR labels and NFC tags (`https://smatdaddy.github.io/q/<inventory id>/<code>`) open the app on iPhone, iPad and Mac.
- `404.html`: GitHub Pages serves it for every `/q/...` link, so people without the app see a "Found this container?" page. It shows only the contact card the inventory's owner published to the app's public iCloud database (record type `ContactCard`, record name = inventory id), read with CloudKit Web Services. No card, no contact details.
- `config.js`: the CloudKit container, environment and a read-only API token (create it in CloudKit Console, Tokens & Keys, allowed origin `https://smatdaddy.github.io`).
- `.nojekyll`: makes GitHub Pages publish the `.well-known` folder.
