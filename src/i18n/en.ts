import type { Texts } from './types'

export const en: Texts = {
  title: 'Monisto — a shared family budget',
  description: 'A family budget for Android: several currencies, works offline, one shared budget on every phone in the family.',
  nav: { features: 'Features', screens: 'Screens', install: 'Install', faq: 'FAQ', story: 'Story' },
  hero: {
    kicker: 'Family budget for Android',
    h1: 'One wallet for the whole family',
    lead: 'Log spending in seconds, in any currency, even offline. The budget is shared on every phone in the family.',
    download: 'Download for Android',
    mb: 'MB',
    meta: 'Version {version} · Android 8+ · updates itself',
    sha: 'SHA-256 checksum',
    alt: 'The Overview screen of the app',
  },
  qr: { title: 'On a computer?', text: 'Point your phone’s camera at the code to open this page on the phone.' },
  features: {
    h2: 'Everything a family needs, nothing extra',
    lead: 'Family money in one place: who spent what, what’s left and what you’re saving for.',
    items: [
      { icon: 'family', title: 'Together', text: 'Entries from every phone in the family in one place. You see who added what, and sync just happens.', screen: 'family', alt: 'The Family screen' },
      { icon: 'currency', title: 'Several currencies', text: 'Pesos, dollars, rubles, drams, crypto — each account in its own currency, totals in one. Rates update by themselves.', screen: 'converter', alt: 'Currency converter' },
      { icon: 'quick', title: 'Seconds per entry', text: 'Amount, category — done. Or scan the QR code on a receipt: the amount and the shop fill in by themselves.', screen: 'entry', alt: 'A new entry' },
      { icon: 'offline', title: 'Works offline', text: 'Entries are saved on the phone at once. The shared budget catches up when you’re back online.', screen: 'home', alt: 'The Overview screen' },
      { icon: 'reports', title: 'Clear reports', text: 'Where the money went, how this month compares, category limits and a monthly recap.', screen: 'reports', alt: 'The Reports screen' },
      { icon: 'goals', title: 'Goals', text: 'A trip, a repair, a safety cushion: how much is saved and how much to put aside each month.', screen: 'goals', alt: 'The Goals screen' },
      { icon: 'trips', title: 'Trips', text: 'A trip budget, spending per day and what’s left — even in a foreign currency.', screen: 'trips', alt: 'The Trips screen' },
    ],
  },
  gallery: {
    h2: 'How it looks',
    light: 'Light',
    dark: 'Dark',
    items: [
      { screen: 'home', caption: 'Overview' },
      { screen: 'entry', caption: 'New entry' },
      { screen: 'reports', caption: 'Reports' },
      { screen: 'recap', caption: 'Month recap' },
      { screen: 'budgets', caption: 'Budgets' },
      { screen: 'goals', caption: 'Goals' },
      { screen: 'trips', caption: 'Trips' },
      { screen: 'family', caption: 'Family' },
    ],
  },
  install: {
    h2: 'How to install',
    inviteTitle: 'You need an invitation code',
    inviteText: 'The app is by invitation for now: enter the code on first launch. Ask the person who invited you.',
    updateTitle: 'How to update',
    updateText: 'Nothing to do: the app tells you about a new version — tap “Update”.',
    news: 'What’s new in {version}',
  },
  faq: {
    h2: 'Questions and answers',
    items: [
      { q: 'Why not on Google Play?', a: 'It will be there soon. For now the app installs from this site — it’s the same app, signed with our key.' },
      { q: 'Is it safe?', a: 'Yes. Android warns about every app from outside Google Play. You can check the file against the checksum under the “Download” button.' },
      { q: 'Where is my data?', a: 'On your phone. If you turn on “Family”, shared entries are visible only to its members. No ads, no tracking.' },
      { q: 'Do I need the internet?', a: 'No. Everything is saved and counted offline. The internet is only for sharing entries with the family and updating rates.' },
      { q: 'How much does it cost?', a: 'It’s free for now.' },
    ],
  },
  story: {
    h2: 'Story and plans',
    lead: 'We built the app for our own family — to keep a shared budget in different currencies, while moving around. Now we’re sharing it.',
    items: [
      { when: '2026', title: 'The start', text: 'First versions: a shared family budget, several currencies, works offline.', done: true },
      { when: 'Now', title: 'A stable version', text: 'Reports, goals, trips, month and year recaps. Installs from this site.', done: false },
      { when: 'Soon', title: 'Google Play', text: 'Installs and updates like any other app.', done: false },
    ],
  },
  footer: { note: 'Android only. Your data stays on your phone.', privacy: 'Privacy', delete: 'Delete data', contact: 'A question or an idea? “More → Feedback” in the app.' },
}
