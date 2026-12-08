import type { Texts } from './types'

export const en: Texts = {
  title: 'Monisto — family budget app for Android',
  description: 'All your family’s spending in one app: any currency, even offline. Everyone on their own phone.',
  nav: { features: 'Features', screens: 'Screens', install: 'Install', faq: 'FAQ', story: 'Story' },
  hero: {
    kicker: 'Family budget for Android',
    h1: 'One wallet for the whole family',
    lead: 'Log spending in seconds, in any currency, even offline. The whole family sees one budget, each on their own phone.',
    download: 'Download for Android',
    mb: 'MB',
    meta: 'Version {version} · Android 8+ · updates automatically',
    sha: 'SHA-256 checksum',
    alt: 'The Overview screen of the app',
  },
  qr: { title: 'On a computer?', text: 'Point your phone’s camera at the code to open this page on the phone.' },
  features: {
    h2: 'What Monisto does',
    lead: 'Family money in one place: who spent what, what’s left and what you’re saving for.',
    items: [
      { icon: 'family', title: 'Together', text: 'Spending from every phone in the family comes together in one place. You see who added what, and there’s nothing to send around.' },
      { icon: 'currency', title: 'Several currencies', text: 'Pesos, dollars, rubles, drams, crypto — each account in its own currency, totals in whichever you like. Rates update by themselves.' },
      { icon: 'quick', title: 'Seconds per entry', text: 'Amount, category — done. Receipt has a QR code? Scan it, and the amount and shop come straight from the receipt.' },
      { icon: 'offline', title: 'Works offline', text: 'Entries are saved on the phone right away, and the family sees them as soon as you’re back online.' },
      { icon: 'reports', title: 'Clear reports', text: 'Where the money went, how this month compares to earlier ones, what’s left in each limit and a monthly recap.' },
      { icon: 'goals', title: 'Goals', text: 'A trip, a renovation, a rainy-day fund: how much is saved and how much to put aside each month.' },
      { icon: 'trips', title: 'Trips', text: 'A trip budget, spending per day and what’s left — even in the local currency.' },
    ],
  },
  gallery: {
    h2: 'How it looks',
    light: 'Light',
    dark: 'Dark',
    prev: 'Previous',
    next: 'Next',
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
    updateTitle: 'How to update',
    updateText: 'When a new version is out, the app lets you know. Just tap “Update”.',
    news: 'What’s new in {version}',
  },
  faq: {
    h2: 'Questions and answers',
    items: [
      { q: 'Why not on Google Play?', a: 'It will be there soon. For now, download it here — and you’ll still get updates.' },
      { q: 'Is it safe?', a: 'Yes. The app has no ads, and we don’t collect your spending. Android shows that warning for anything not from Google Play. If you want to check the file, the checksum is under the “Download” button.' },
      { q: 'Where is my data?', a: 'On your phone. If you turn on “Family”, shared entries are visible only to its members. No ads, no tracking.' },
      { q: 'Do I need the internet?', a: 'No. Everything is saved and counted offline. The internet is only for sharing entries with the family and updating rates.' },
      { q: 'How much does it cost?', a: 'It’s free for now.' },
    ],
  },
  story: {
    h2: 'Story and plans',
    lead: 'We built Monisto for our own family: we move a lot, and our money is in different currencies. Now we’re sharing it with you.',
    items: [
      { when: '2026', title: 'The start', text: 'First versions: a shared family budget, several currencies, works offline.', done: true },
      { when: 'Now', title: 'What’s there now', text: 'Reports, goals, trips, month and year recaps.', done: false },
      { when: 'Soon', title: 'Google Play', text: 'Install it from Google Play, like any other app.', done: false },
    ],
  },
  footer: { note: 'Android only. Your data stays on your phone.', privacy: 'Privacy', delete: 'Delete data', contact: 'A question or an idea? “More → Feedback” in the app.' },
}
