# monisto-site

Сайт **monisto.app**: семейный бюджет Monisto для Android — возможности, экраны, установка APK, вопросы, история,
политика конфиденциальности и удаление данных. Vite + React 19 + TypeScript + Tailwind 4; страницы собираются
заранее (статический HTML), публикуются в GitHub Pages.

## Команды
| Команда | Что делает |
|---|---|
| `npm run dev` | локально на http://127.0.0.1:5180 |
| `npm run release` | взять `version.json` последнего релиза приложения → `src/release/release.json` |
| `npm run check` | линт, тесты, сборка, проверка `dist/` — то же, что в CI |
| `npm run screens -- <файлы или папки> [--top=<px>]` | любые скриншоты (PNG/JPG/WebP, с телефона или из приложения) → `public/screens/<экран>-<dark\|light>.webp` 480×1041; экран и тема — из имени файла (`Home_dark.png`), без темы — по яркости; `--top` срезает строку состояния телефона; проверяет, что у каждого экрана галереи есть обе темы, и перерисовывает `og.png` |
| `npm run og` | картинка для ссылок `public/og.png` 1200×630 из текстов, иконки и `home-dark` (нужен Playwright с Chromium) |
| `npm run update` | релиз → `og.png` → все проверки: перед PR после изменений приложения |

## Где что
- Тексты — `src/i18n/{ru,en,es}.ts` (одна форма, тест следит); установка и политика — `install.json`, `legal.json`
  (перенесены из `co-shell/scripts/landing_texts.py` и `privacy_pages.py`).
- Компоненты — atomic design (тест `layers.test.mjs`: слой берёт только из предыдущих):
  - `src/ui/atoms` — Container, Chip, IconButton, PrimaryLink, Card, Badge, IconTile, Chevron, Logo, Reveal;
  - `src/ui/molecules` — DownloadButton, Brand, Disclosure, TitleText, PhoneFrame/Screen, Phone, CopyButton, LangSwitch, QrHint;
  - `src/ui/organisms` — Header, Footer, Section, DownloadBlock, StickyDownload, Carousel, Lightbox;
  - `src/templates` — LandingTemplate (главная), DocumentTemplate (политика, удаление);
  - `src/pages` — разделы главной (`home/`), `legal/`, `Chooser`, `NotFound`. Иконки приложения — `src/icons/Icon.tsx`.
- Страницы — `src/routes.ts`: `/` (выбор языка), `/<lang>/`, `/privacy/<lang>/`, `/delete/<lang>/` — те же пути, что у старого лендинга. `404.html` — «Такой страницы нет» на ru и en: язык из адреса, потом браузера.
  Главная — на русском и английском, с переключателем языка в шапке (`HOME_LANGS` в `src/site.ts`, владелец 2026-12-11);
  `/es/` ведёт на `/ru/`, испанские тексты остаются в `src/i18n/`. Политика и удаление — на всех трёх языках: на них ссылается приложение.
- Экраны, иконки, шрифты — из приложения: в `co-shell` `scripts/site_screens.sh ../monisto-site` (экраны 480×1041
  на английском для всех языков, с вымышленными и исчезнувшими валютами, именами и местами → `public/screens/`; иконки по `src/icons/names.json` → `src/icons/app-icons.ts`; шрифты → `public/fonts/`).
- SEO — `src/seo/`: canonical, hreflang (+ x-default → `/`), Open Graph, Twitter, JSON-LD (MobileApplication, FAQPage) в `<head>`
  (`src/head.ts`); при сборке — `robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`, QR-коды `qr/<lang>.svg`.
  Поисковикам сайт закрыт (`noindex`); открыть — `INDEXED = true` в `src/site.ts` (главные — в поиск, политика — нет).
- Лёгкость: в браузере Preact вместо React (тот же код, алиас в `vite.config.ts`, только сборка); политика, удаление и `/` — без JS;
  `scripts/assets.mjs` делает из файлов приложения `favicon.ico`, PNG-иконки и шрифты WOFF2 (только нужные буквы, тест следит).
- «Скачать» всегда ведёт на `https://github.com/winerar/monisto-releases/releases/latest/download/monisto.apk`
  (`APK_URL` в `src/release/release.ts`, владелец 2026-12-13). Версия, размер, SHA-256 и «Что нового» — из `version.json`
  последнего релиза `winerar/monisto-releases` при сборке (`scripts/fetch-release.mjs` → `release-source.mjs`); пока релиза нет,
  `release.json` пустой и рядом с кнопкой их нет (`RELEASED`). Переменная `RELEASES_REPO` заменяет источник — не задавать без нужды.
- `/download/` — короткий адрес для ссылок и QR: ведёт к шагам установки `/ru/#install`.

## Автоматически
- Публикация: push в `main`, раз в сутки и по релизу приложения (ниже). Версия и APK берутся из релиза при каждой сборке.
- PR: `Checks` (линт, тесты, сборка, `dist/`); тесты следят за текстами на трёх языках, пружинами, наведением, экранами
  (обе темы, 480×1041, до 80 КБ), шрифтами, иконкой и `og.png`.
- Зависимости и экшены: Dependabot, по понедельникам одним PR на каждую группу (`.github/dependabot.yml`).

## Публикация
`.github/workflows/deploy.yml`: push в `main`, раз в сутки, вручную и по `repository_dispatch: release`.

Репозиторий публичный: Actions и артефакты бесплатны, всё идёт на машинах GitHub (`ubuntu-latest`). Свой раннер в публичном
репозитории не ставить — чужой PR запустил бы на нём свой код.

Один раз (владелец):
1. **Settings → Pages → Source: GitHub Actions.**
2. Porkbun, DNS `monisto.app`: A-записи `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   `www` → CNAME `winerar.github.io`. MX (переадресацию почты) не трогать.
3. **Settings → Pages → Custom domain: `monisto.app`** → дождаться проверки → **Enforce HTTPS**.
4. Переменную `RELEASES_REPO` не задавать: сайт сам перейдёт на `monisto-releases` с первым релизом Monisto (если задана — удалить).
