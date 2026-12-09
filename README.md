# Progress

Круговой индикатор прогресса и мобильное демо на HTML, CSS и JavaScript.

## Локальный запуск

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Откройте `http://127.0.0.1:8000`.

## Подключение компонента

Скопируйте `circle-progress.js` и `circle-progress.css` в одну папку. Подключите JavaScript как модуль. Он загрузит стили компонента.

```html
<script type="module" src="./circle-progress.js"></script>
<circle-progress id="upload" value="25" label="Загрузка файла"></circle-progress>
```

Управлять состоянием можно через свойства элемента.

```js
await customElements.whenDefined('circle-progress');

const progress = document.querySelector('#upload');
progress.value = 60;
progress.animated = true;
progress.hidden = false;
```

- `value` задаёт заполнение по часовой стрелке. Конечные числа ограничиваются диапазоном 0–100, некорректное значение даёт 0. Пустое кольцо соответствует 0, полное — 100.
- `animated` включает вращение с текущим заполнением.
- `hidden` скрывает компонент. В демо место под кольцом сохраняется, поэтому элементы управления остаются на своих позициях.
- Атрибут `label` задаёт доступное имя индикатора.

## GitHub Pages

В настройках репозитория откройте **Pages**, выберите **Deploy from a branch** и укажите `main` и `/(root)`. Файлы готовы к раздаче из корня репозитория. [Инструкция GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
