# ── OBM Editor · Makefile ────────────────────────────────────────────────
.PHONY: help dev build preview install \
        docker-up docker-down docker-build docker-rebuild docker-logs \
        clean

# Default target
help:
	@echo ""
	@echo "  OBM Editor — команды"
	@echo ""
	@echo "  Разработка (локально)"
	@echo "  ─────────────────────"
	@echo "  make install      Установить зависимости (npm install)"
	@echo "  make dev          Запустить dev-сервер  → http://localhost:3000"
	@echo "  make build        Собрать production-сборку в /dist"
	@echo "  make preview      Preview production-сборки → http://localhost:3000"
	@echo ""
	@echo "  Docker"
	@echo "  ──────"
	@echo "  make docker-up      Поднять контейнер (сборка если нужно)"
	@echo "  make docker-down    Остановить контейнер"
	@echo "  make docker-build   Собрать Docker-образ"
	@echo "  make docker-rebuild Пересобрать без кеша + поднять"
	@echo "  make docker-logs    Показать логи контейнера"
	@echo ""
	@echo "  Утилиты"
	@echo "  ───────"
	@echo "  make clean          Удалить /dist и /node_modules"
	@echo ""

# ── Local ────────────────────────────────────────────────────────────────

install:
	npm install

dev:
	npm run dev

build:
	npm run build

preview: build
	npm run preview

# ── Docker ───────────────────────────────────────────────────────────────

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
	@echo "-> http://localhost:3000"

docker-logs:
	docker compose logs -f

# ── Utils ────────────────────────────────────────────────────────────────

clean:
	rm -rf dist node_modules
	@echo "Cleaned dist/ and node_modules/"
