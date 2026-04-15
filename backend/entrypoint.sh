#!/bin/bash
set -e

# Wait for PostgreSQL
while ! python -c "import psycopg2; psycopg2.connect(dbname='${POSTGRES_DB}', user='${POSTGRES_USER}', password='${POSTGRES_PASSWORD}', host='${POSTGRES_HOST}')" 2>/dev/null; do
  echo "Waiting for postgres..."
  sleep 1
done
echo "PostgreSQL started"

python manage.py makemigrations prompts --noinput
python manage.py migrate --noinput

# Create superuser
python manage.py shell -c "from django.contrib.auth import get_user_model; User = get_user_model(); User.objects.filter(username='admin').exists() or User.objects.create_superuser('admin', 'admin@example.com', 'admin123')"

exec gunicorn config.wsgi:application --bind 0.0.0.0:8000
