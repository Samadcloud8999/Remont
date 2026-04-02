# PhoneFix Pro

Производственный сайт сервиса ремонта телефонов с полноценной админкой.

## Технологии

- React 18 + Vite
- React Router v6
- CSS Modules
- Swiper.js (карусели)
- Framer Motion (анимации)
- React Icons
- localStorage (персистентное хранилище)

## Запуск

```bash
npm install
npm run dev
```

Откройте: http://localhost:5173

## Админ-панель

URL: http://localhost:5173/admin/login  
Пароль: **admin123**

### Возможности админки:
- Товары — полный CRUD, переключатель видимости
- Услуги — цены, сроки, иконки
- Категории — фото, описания
- Отзывы — модерация, рейтинг
- FAQ — вопросы/ответы
- Баннеры — акции на главной
- Контакты и Hero — редактирование текстов

Все изменения мгновенно отражаются на сайте (localStorage).

## Структура

```
src/
├── components/
│   ├── layout/   # Header, Footer, MainLayout, AdminLayout
│   └── ui/       # Button, Badge, ProductCard, StarRating
├── context/      # AppContext (глобальный стейт)
├── data/         # initialData.js (моковые данные)
└── pages/
    ├── admin/    # Все страницы админки
    └── *.jsx     # Публичные страницы
```
