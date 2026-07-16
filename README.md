# TaskFlow - Управление задачами

Красивое современное приложение для управления задачами с FastAPI бэкендом и красивым фронтендом.

## 🚀 Возможности

- ✅ Добавление, редактирование и удаление задач
- 🎨 Современный дизайн с градиентами и анимациями
- 🔍 Фильтрация задач (Все / Активные / Выполненные)
- 📊 Статистика выполнения задач
- 💾 Автономный режим (localStorage fallback)
- 📱 Адаптивный дизайн

## 🛠️ Технологии

- **Backend**: FastAPI, Uvicorn, Pydantic
- **Frontend**: HTML, JavaScript, TailwindCSS
- **Deployment**: Docker, Render

## 📦 Установка

### Локальная установка

1. Клонируйте репозиторий:
```bash
git clone <your-repo-url>
cd thirt_project
```

2. Создайте виртуальное окружение:
```bash
python -m venv .venv
source .venv/bin/activate  # Linux/Mac
.venv\Scripts\activate     # Windows
```

3. Установите зависимости:
```bash
pip install -r requirements.txt
```

4. Запустите сервер:
```bash
python main.py
```

5. Откройте в браузере: `http://localhost:8000`

## 🐳 Docker

### Сборка и запуск

```bash
docker build -t taskflow .
docker run -p 8000:8000 taskflow
```

## ☁️ Бесплатный деплой

### Вариант 1: Render (рекомендуется)
- **Бесплатно**: 750 часов/месяц
- **Лимиты**: 512MB RAM, sleeps после 15 мин неактивности

1. Создайте аккаунт на [render.com](https://render.com)
2. Подключите ваш GitHub репозиторий
3. Render автоматически обнаружит `render.yaml` и настроит деплой
4. Приложение будет доступно по адресу `https://taskflow.onrender.com`

### Вариант 2: Railway
- **Бесплатно**: $5 кредитов/месяц
- **Лимиты**: 512MB RAM, 1GB диска

1. Создайте аккаунт на [railway.app](https://railway.app)
2. Подключите GitHub репозиторий
3. Railway автоматически обнаружит `railway.toml`
4. Деплой начнётся автоматически

### Вариант 3: Vercel
- **Бесплатно**: Неограниченно для хобби-проектов
- **Лимиты**: 100GB bandwidth/месяц

1. Создайте аккаунт на [vercel.com](https://vercel.com)
2. Установите Vercel CLI: `npm i -g vercel`
3. Запустите: `vercel`
4. Следуйте инструкциям

## 📡 API Endpoints

- `GET /` - Главная страница
- `GET /api/tasks` - Получить все задачи
- `POST /api/tasks` - Создать задачу
- `PATCH /api/tasks/{id}` - Обновить задачу
- `DELETE /api/tasks/{id}` - Удалить задачу

## 🔧 Конфигурация

Для продакшена рекомендуется:
- Заменить in-memory хранилище на базу данных (PostgreSQL, MongoDB)
- Добавить аутентификацию
- Настроить CORS
- Добавить логирование

## 📝 Лицензия

MIT License
