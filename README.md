# AI Prompt Library

A full-stack application built for managing and viewing AI prompts with complexity ratings and Redis-powered view counters.

## Tech Stack

| Component         | Technology            |
|-------------------|-----------------------|
| **Frontend**      | Angular 16            |
| **Backend**       | Django 4.2 / Python 3.11 |
| **Database**      | PostgreSQL 14         |
| **Cache/Counter** | Redis 7               |
| **Deployment**    | Docker + Docker Compose|

## Prerequisites

- Target runtime environment: Docker & Docker Compose

## Quick Start

1. Set `.env` or use it as provided (Postgres and Django secrets):
   `POSTGRES_DB=promptdb`
   `POSTGRES_USER=promptuser`
   `POSTGRES_PASSWORD=promptpass`
   `SECRET_KEY=super-secret-key-change-in-production`

2. Deploy using Docker Compose:
   ```bash
   docker-compose up --build
   ```

3. Open the application: 
   Navigate to `http://localhost:80/` in your web browser.

## API Endpoints

| Method | URL | Description | Body / Response |
|--------|-----|-------------|-----------------|
| `GET`  | `/api/prompts/` | Retrieves all prompts | `[ { id, title, content, complexity, created_at }, ... ]` |
| `POST` | `/api/prompts/` | Creates a new prompt | **Body**: `{ title, content, complexity }`<br>**Resp**: `201 Created` or `400 Bad Request` + validation errs |
| `GET`  | `/api/prompts/<id>/` | Gets a single prompt and increments its redis view counter | Returns single prompt object with `view_count` |

## Architecture

1. **Nginx Frontend Proxy**: Nginx directly serves Angular static assets on Port 80 and proxypass routes matching `/api/` upstream to the Django container gracefully.
2. **Django Core**: Django provides simple `JsonResponse` views and runs on Gunicorn, migrating schemas into PostgreSQL.
3. **Redis Caching**: Interjected into prompt-detail fetching to safely increment hits without overloading the database or blocking requests.

## Screenshots
*(Insert screenshots highlighting UI interfaces, errors, and detail counter here)*
