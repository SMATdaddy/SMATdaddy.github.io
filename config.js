// Settings for the "Found this container?" page.
// The page reads one public ContactCard record from Scent Inventory's iCloud container.
// ckAPIToken: create it in CloudKit Console > iCloud.com.smatzone.ScentInventory > Tokens & Keys
// > API Tokens (environment Production, sign-in callback "Post message", allowed origin
// https://smatdaddy.github.io). An API token only allows reading the public database; it is
// not a secret.
window.FOUND_CONFIG = {
  container: 'iCloud.com.smatzone.ScentInventory',
  environment: 'production',
  ckAPIToken: '',
};
