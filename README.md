# ShopHub

ShopHub is a multi-category ecommerce platform built around the technical specification in [docs/ShopHub_Full_TZ.md](/c:/Users/ruslaninoyatov/Desktop/ShopHub/docs/ShopHub_Full_TZ.md).

## Structure

- `backend/` Django + DRF API
- `frontend/` React + Vite storefront
- `nginx/` reverse proxy config
- `docs/` product and technical documentation

## Current state

This repository now contains a real implementation foundation:

- Django project skeleton with ecommerce domain models
- Core API routes for auth, catalog, cart, wishlist, orders, reviews, and banners
- React storefront shell with key public pages and local cart / wishlist state
- Docker compose setup for `frontend`, `backend`, `db`, `redis`, and `nginx`

## Local setup

### Backend

1. Install Python 3.12+ and create a virtual environment.
2. Install dependencies:

```bash
pip install -r backend/requirements.txt
```

3. Copy `.env.example` to `.env`.
4. Run migrations:

```bash
cd backend
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

1. Install Node dependencies:

```bash
cd frontend
npm install
npm run dev
```

## Docker

```bash
docker compose up --build
```

Open:

- `http://localhost:8080/`
- Admin: `http://localhost:8080/admin/`

## Notes

- The current machine used for scaffolding did not have Python installed, so backend runtime verification could not be completed in-session.
- Frontend pages currently use a mock catalog to make UI development fast while the real API is connected.
