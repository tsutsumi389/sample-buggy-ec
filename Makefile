.PHONY: build up down restart logs ps clean rebuild shell

# ビルド
build:
	docker compose build

# 起動
up:
	docker compose up -d

# 停止
down:
	docker compose down

# 再起動
restart:
	docker compose restart

# ログ表示
logs:
	docker compose logs -f

# コンテナ一覧
ps:
	docker compose ps

# コンテナ・イメージ削除
clean:
	docker compose down --rmi all --volumes

# リビルドして起動
rebuild:
	docker compose up -d --build

# コンテナにシェル接続
shell:
	docker compose exec web sh

# バグモード有効で起動
up-bug:
	BUG_MODE=true docker compose up -d
