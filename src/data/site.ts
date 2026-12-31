// Links and names shared by every page.
const repo = 'https://github.com/RafaelGoulartB/Heronite';
const latest = `${repo}/releases/latest`;

export const site = {
  name: 'Heronite',
  url: 'https://heronite.app',
  email: 'hello@heronite.app',
  author: 'Rafael Goulart',
  repo,
  releases: latest,
  discussions: `${repo}/discussions`,
  issues: `${repo}/issues/new/choose`,
  license: `${repo}/blob/main/LICENSE`,
  contributing: `${repo}/blob/main/CONTRIBUTING.md`,
  privacy: `${repo}/blob/main/PRIVACY.md`,
  codeSigningPolicy: `${repo}/blob/main/CODE_SIGNING_POLICY.md`,
  // Heronite's list of add-ons, and the add-ons the project makes itself.
  addons: 'https://github.com/RafaelGoulartB/heronite-addons',
  officialAddons: 'https://github.com/RafaelGoulartB/heronite-addons-official',
};

// Cloudflare Web Analytics: counts visits without cookies or tracking people. The token only
// names the site to Cloudflare, so it is public by design.
export const analyticsToken = '4ab1ac1c02ff42f8ba3476a55ce16a63';

export const downloads = {
  windowsInstaller: `${latest}/download/Heronite-Setup-x86_64.exe`,
  windowsArmInstaller: `${latest}/download/Heronite-Setup-aarch64.exe`,
  windowsArmPortable: `${latest}/download/Heronite-Portable-aarch64.zip`,
  windowsPortable: `${latest}/download/Heronite-Portable-x86_64.zip`,
  appImage: `${latest}/download/Heronite-x86_64.AppImage`,
};

export const stores = [
  { icon: 'steam', name: 'Steam' },
  { icon: 'epic', name: 'Epic Games' },
  { icon: 'gog', name: 'GOG' },
  { icon: 'amazon', name: 'Amazon Games' },
  { icon: 'battlenet', name: 'Battle.net' },
  { icon: 'ea', name: 'EA app' },
  { icon: 'ubisoft', name: 'Ubisoft Connect' },
  { icon: 'rockstar', name: 'Rockstar Games' },
] as const;

export const mainNav = [
  { href: '/features/', key: 'features' },
  { href: '/addons/', key: 'addons' },
  { href: '/guides/', key: 'guides' },
  { href: '/compare/', key: 'compare' },
  { href: '/docs/', key: 'docs' },
] as const;
