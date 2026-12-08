# AGENTS.md — monisto-site

Сайт monisto.app (Vite + React + TS + Tailwind 4, статические страницы → GitHub Pages). Обзор и команды — `README.md`.

## Правила
1. Перед коммитом — `npm run check` (линт, тесты, сборка). Любое изменение поведения — с тестом.
2. Текст — только в `src/i18n/`, **сразу на ru, en, es**; тон — коротко и дружелюбно, без технических слов.
3. На сайте только Monisto: без Co-Shell и без iPhone; приложение для любой семьи — не «на двоих» (владелец, 2026-12-07; тест `i18n.test.ts`).
4. Вид меняется после «ок» владельца: сначала скриншот/макет, потом код. Только тёмная тема «Лайм» приложения (`src/styles.css`, владелец 2026-12-07).
10. Каждый интерактивный элемент анимирован, и только пружинами приложения (`Motion.kt` → `npm run springs` → `src/springs.css`):
    нажатие — spatial-fast до глубины Tactile (0.90 / 0.93 / 0.97), отпускание — bouncy, движение — spatial, цвет и прозрачность — effects.
    Других длительностей и кривых нет (тест `springs.test.mjs`); `prefers-reduced-motion` выключает всё.
5. Экраны, иконки и шрифты — только из приложения: `co-shell/scripts/site_screens.sh ../monisto-site` (экраны — все 480×1041,
   суммы в USD, RUB, USDT, AMD; иконки — векторы приложения по списку `src/icons/names.json` → `app-icons.ts`; шрифты Onest и JetBrains Mono).
   Логотип и иконки — иконка Monisto «М6» (`public/app-icon.svg`, до 36 px — упрощённая `app-icon-small.svg`; геометрия —
   `co-shell/scripts/agent/icon_1158.py`, владелец 2026-12-08). В приложении пока старая ракушка, и `site_assets.py` перепишет ею `app-icon.svg` — после него верните файл (`git checkout public/app-icon.svg`;
   тест `dist.test.mjs` следит). Новая иконка: имя в `names.json` → `python3 scripts/site_assets.py` в co-shell. Других наборов иконок нет; заголовки — SemiBold, как в приложении.
6. Политика и удаление данных должны совпадать с тем, что делает приложение; правишь — правь и в `co-shell`.
7. Пути страниц не менять: приложение ссылается на `/privacy/<lang>/` и `/delete/<lang>/`.
8. Не для поисковиков: `noindex, nofollow` на каждой странице (`src/site.ts`), пока владелец не решит иначе.
9. Маленькие файлы по одной теме; блок страницы — свой файл в `src/pages/home/`.
