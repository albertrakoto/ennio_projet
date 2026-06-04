# ENNIO_SYSTEM Makefile - Albert Rakotovoavy (M1 GID)

.PHONY: help up down logs build

# Manampy fanampiana ho an'ny mpampiasa
help:
	@echo "ENNIO_SYSTEM Commands:"
	@echo "  make up      - Handefa ny system manontolo (Docker)"
	@echo "  make down    - Hajanona ny system"
	@echo "  make build   - Hanamboatra (build) ny containers"
	@echo "  make logs    - Hijery ny log rehetra"

# Handefa ny system
up:
	docker-compose up -d

# Hajanona ny system
down:
	docker-compose down

# Build indray raha misy fanovana
build:
	docker-compose up --build

# Hijery ny logs amin'ny fotoana tena izy
logs:
	docker-compose logs -fo