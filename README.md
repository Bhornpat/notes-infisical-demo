# Notes Infisical Demo

Small Node.js demo showing:
- static secrets from Infisical
- environment separation (dev/staging/prod)
- machine identity auth
- dynamic DB credential flow

## Routes
- GET /health
- GET /notes
- POST /notes

## Run Postgres
docker compose up -d

## Install
npm install

## Required local vars
INFISICAL_UNIVERSAL_AUTH_CLIENT_ID=
INFISICAL_UNIVERSAL_AUTH_CLIENT_SECRET=
INFISICAL_PROJECT_ID=
INFISICAL_ENV_SLUG=dev
PORT=3000

## Start
npm run dev