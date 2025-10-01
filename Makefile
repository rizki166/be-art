ENV_FILE=.env
# Path ke data-source
DATA_SOURCE=src/core/data_source.ts
MIGRATION_DIR=./src/core/migrations

copyEnv:
	cp ".env.$(ENV)" $(ENV_FILE)

# Generate migration
migration:
	@if [ -z "$(name)" ]; then \
		echo "Usage: make migration name=user_table"; \
	else \
		npm run typeorm -- migration:generate $(MIGRATION_DIR)/$(name) -d $(DATA_SOURCE); \
	fi

seed:
	npm run seed

# Run all migrations
migrate:
	npm run migrate

# Revert last migration
migrate-revert:
	npm run migrate:revert

deploy:
	make ENV=production copyEnv
	docker-compose down && docker-compose build && docker-compose up -d