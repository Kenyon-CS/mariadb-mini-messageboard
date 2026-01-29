.DEFAULT_GOAL := help

help:
	@echo "make install"
	@echo "make initdb          # run schema.sql into your DB (prompts for password)"
	@echo "make run             # run using PORT from .env"
	@echo "make run PORT=41xx    # override port"
	@echo ""

install:
	npm install

checkenv:
	@if [ ! -f .env ]; then \
		echo "ERROR: .env not found. Run: cp .env.example .env (then edit it)"; \
		exit 1; \
	fi

# If PORT isn't provided on the command line, rely on .env
run: checkenv
	@if [ -z "$(PORT)" ]; then \
		npm start; \
	else \
		PORT=$(PORT) npm start; \
	fi

# Convenience: initialize your schema into your per-student DB
initdb: checkenv
	@DB_NAME=$$(grep '^DB_NAME=' .env | head -n1 | cut -d= -f2); \
	DB_USER=$$(grep '^DB_USER=' .env | head -n1 | cut -d= -f2); \
	if [ -z "$$DB_NAME" ] || [ -z "$$DB_USER" ]; then \
		echo "ERROR: DB_NAME or DB_USER missing in .env"; \
		exit 1; \
	fi; \
	echo "Running schema.sql into $$DB_NAME as $$DB_USER (you will be prompted for your DB password)"; \
	mariadb -u "$$DB_USER" -p "$$DB_NAME" < schema.sql
