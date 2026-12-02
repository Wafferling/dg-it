# Делаем годно — dg-it.ru

Статический лендинг ИТ-услуг. Чистый HTML + CSS + JS, без фреймворков.

## Локальный просмотр

```bash
cd /path/to/dg-it
python3 -m http.server 8080 --bind 127.0.0.1
```

Откройте http://127.0.0.1:8080

## Контакты на сайте

- Email: notail74@gmail.com
- Telegram: [@Wafferling](https://t.me/Wafferling)
- Телефон: +7 (958) 500-10-30

## Выкладка на Reg.ru (статика)

1. В панели Reg.ru откройте хостинг домена **dg-it.ru** → **Файловый менеджер** (или подключитесь по FTP).
2. Корневая папка сайта обычно: `www/`, `public_html/` или `dg-it.ru/public_html/` — уточните в панели для вашего тарифа.
3. Загрузите **содержимое** этого проекта (не саму папку `dg-it` целиком как единственный уровень, если Document Root уже указывает на корень сайта):

   ```
   index.html
   favicon.svg
   css/styles.css
   js/main.js
   ```

4. Файлы `.git`, `README.md`, архивы на хостинг класть не обязательно.
5. Проверьте https://dg-it.ru — должен открыться главный экран.
6. Если шрифты Google Fonts блокируются политикой — скачайте Unbounded и Onest локально в `fonts/` и поправьте `@font-face` в CSS (сейчас подключение через fonts.googleapis.com).

## Структура

```
dg-it/
├── index.html
├── favicon.svg
├── css/styles.css
├── js/main.js
└── README.md
```
