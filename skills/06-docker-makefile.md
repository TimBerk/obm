# Skill: Docker и Makefile

## Dockerfile (multi-stage)

```dockerfile
# Stage 1: deps — кешируется, если package-lock.json не изменился
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Stage 2: builder — пересобирается при изменении src/
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Stage 3: runner — минимальный nginx образ, только /dist
FROM nginx:1.27-alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## docker-compose.yml

```yaml
services:
  app:
    build: .
    ports:
      - "3000:80"
```

## .dockerignore

```
node_modules
dist
.git
*.md
```

## Makefile targets

```makefile
.PHONY: dev build preview install docker-up docker-down docker-build docker-rebuild docker-logs clean help

dev:
	npm run dev

build:
	npm run build

preview: build
	npm run preview

install:
	npm install

docker-up:
	docker compose up --build -d
	@echo "→ http://localhost:3000"

docker-down:
	docker compose down

docker-build:
	docker compose build

docker-rebuild:
	docker compose down
	docker compose build --no-cache
	docker compose up -d

docker-logs:
	docker compose logs -f

clean:
	rm -rf dist node_modules

help:
	@echo "make dev | build | preview | install"
	@echo "make docker-up | docker-down | docker-rebuild | docker-logs"
	@echo "make clean"
```

## Кеширование Docker-слоёв

| Слой      | Инвалидируется при              | Время      |
|-----------|---------------------------------|------------|
| `deps`    | изменении `package-lock.json`   | ~30-60 сек |
| `builder` | изменении любого файла в `src/` | ~4-5 сек   |
| `runner`  | изменении `dist/`               | <1 сек     |

Обычная пересборка после правки кода занимает ~5 сек.
