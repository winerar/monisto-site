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

## Где что
- Тексты — `src/i18n/{ru,en,es}.ts` (одна форма, тест следит); установка и политика — `install.json`, `legal.json`
  (перенесены из `co-shell/scripts/landing_texts.py` и `privacy_pages.py`).
- Страницы — `src/routes.ts`: `/` (выбор языка), `/<lang>/`, `/privacy/<lang>/`, `/delete/<lang>/` — те же пути, что у старого лендинга.
- Экраны, иконки, шрифты — из приложения: в `co-shell` `scripts/site_screens.sh ../monisto-site` (экраны 480×1041 с суммами
  в USD, RUB, USDT, AMD → `public/screens/`; иконки по `src/icons/names.json` → `src/icons/app-icons.ts`; шрифты → `public/fonts/`).
- SEO — `src/seo/`: canonical, hreflang (+ x-default → `/`), Open Graph, Twitter, JSON-LD (MobileApplication, FAQPage) в `<head>`
  (`src/head.ts`); при сборке — `robots.txt`, `sitemap.xml`, `site.webmanifest`, `llms.txt`, QR-коды `qr/<lang>.svg`.
  Поисковикам сайт закрыт (`noindex`); открыть — `INDEXED = true` в `src/site.ts` (главные — в поиск, политика — нет).
- Лёгкость: в браузере Preact вместо React (тот же код, алиас в `vite.config.ts`, только сборка); политика, удаление и `/` — без JS;
  `scripts/assets.mjs` делает из файлов приложения `favicon.ico`, PNG-иконки и шрифты WOFF2 (только нужные буквы, тест следит).
- Версия и ссылка на APK — из релиза при сборке (`scripts/fetch-release.mjs`, переменная `RELEASES_REPO`;
  по умолчанию `winerar/co-shell-releases`).

## Публикация
`.github/workflows/deploy.yml`: push в `main`, раз в сутки, вручную и по `repository_dispatch: release`.

Проверки и публикация идут на ноутбуке владельца (раннер с меткой `laptop`, минуты Actions не тратятся), как у приложения.
Пока ноутбук выключен или спит, задачи ждут в очереди (до суток). Срочно без ноутбука: Settings → Variables → `RUNNER` = `ubuntu-latest`
(тратит минуты; удалить переменную — снова ноутбук). Раннер ставится один раз, рядом с раннером co-shell в той же Ubuntu (WSL):
1. github.com/winerar/monisto-site → **Settings → Actions → Runners → New self-hosted runner**, скопировать токен из `--token …`.
2. Скачать [scripts/setup-runner.sh](https://github.com/winerar/monisto-site/blob/main/scripts/setup-runner.sh) (**Download raw file**)
   и в Ubuntu: `bash /mnt/c/Users/<имя>/Downloads/setup-runner.sh <токен>`. Ноутбук будит та же задача Windows, что и раннер co-shell.

Один раз (владелец):
1. **Settings → Pages → Source: GitHub Actions.** Для приватного репозитория Pages есть только на платном плане —
   иначе сделать репозиторий публичным (секретов в нём нет).
2. Porkbun, DNS `monisto.app`: A-записи `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   `www` → CNAME `winerar.github.io`. MX (переадресацию почты) не трогать.
3. **Settings → Pages → Custom domain: `monisto.app`** → дождаться проверки → **Enforce HTTPS**.
4. Когда появится `monisto-releases`: Settings → Variables → `RELEASES_REPO` = `winerar/monisto-releases`.
