# User Frontend (MVP)

Отдельный пользовательский фронтенд для CodeLab.

## Стек

- Next.js 15 + React 19 + TypeScript
- Zod для валидации API ответов
- Ant Design + базовые CSS стили
- Middleware для защиты приватных маршрутов

## Запуск

```bash
cd codelab-user-frontend
npm install
npm run dev
```

Открыть: http://localhost:3020

## Переменные окружения

Создайте `.env.local`:

```bash
NEXT_PUBLIC_CORE_API_URL=http://localhost:8000
NEXT_PUBLIC_AUTH_API_URL=http://localhost:8003/api/v1
```

## Текущий функционал каркаса

- `/login` - вход (Password Grant)
- `/register` - регистрация
- `/app/projects` - список и создание проектов
- `/app/approvals` - список подтверждений
- `/app/llm-providers` - список LLM провайдеров пользователя
- `/app/profile` - профиль/сессия

## Дальше

1. Перевести хранение токенов на secure HttpOnly cookie flow (BFF)
2. Добавить чат с real-time NDJSON streaming
3. Добавить полный CRUD агентов и провайдеров
