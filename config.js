// Settings for the "Found this container?" page.
// The page reads one public ContactCard record from Scent Inventory's iCloud container.
// ckAPIToken: create it in CloudKit Console > iCloud.com.smatzone.ScentInventory > Tokens & Keys
// > API Tokens (environment Production, sign-in callback "Post message", allowed origin
// https://smatdaddy.github.io). An API token only allows reading the public database; it is
// not a secret.
window.FOUND_CONFIG = {
  container: 'iCloud.com.smatzone.ScentInventory',
  environment: 'production',
  ckAPIToken: '4973b88cdeed34c80a1b1644077a40cd1a8eec0dbb2c1de8ba4f6b340ee8bd0d',
};
