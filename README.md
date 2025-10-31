# Простая стартовая страница для GitHub Pages

Используйте эти файлы, чтобы быстро опубликовать сайт на GitHub Pages.

## Быстрый старт
1. Создайте публичный репозиторий (например, `my-pages-site`) на GitHub.
2. Скопируйте файлы в папку проекта.
3. В терминале выполните:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <URL вашего репозитория>
   git push -u origin main
   ```
4. В GitHub: **Settings → Pages → Deploy from a branch** → Branch: `main`, Folder: `/ (root)` → Save.
5. Откройте выданный адрес (обычно `https://<ваш-логин>.github.io/<имя-репозитория>/`).

## Проверка автообновления
- Измените текст в `index.html` (например, версию на `v1.0.1`), сделайте `commit` и `push`.
- Через 10–60 сек страница обновится автоматически.