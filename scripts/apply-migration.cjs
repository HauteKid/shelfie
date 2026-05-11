/**
 * Применяет supabase/migrations/001_initial.sql к удалённой базе Supabase.
 * Нужна строка DATABASE_URL в .env.local (см. Supabase → Settings → Database → URI).
 */
require("dotenv").config({ path: require("path").join(process.cwd(), ".env.local") });

const fs = require("fs");
const path = require("path");
const pg = require("pg");

const url = process.env.DATABASE_URL;
if (!url) {
  console.error(`
Не найден DATABASE_URL в .env.local.

1. Supabase → Project Settings → Database
2. Скопируй "Connection string" → URI (режим Session или Direct)
3. Подставь пароль базы вместо [YOUR-PASSWORD]
4. Добавь в .env.local строку:
   DATABASE_URL=postgresql://postgres.... 

Потом снова: npm run db:apply
`);
  process.exit(1);
}

const sqlPath = path.join(__dirname, "..", "supabase", "migrations", "001_initial.sql");
const sql = fs.readFileSync(sqlPath, "utf8");

const client = new pg.Client({
  connectionString: url,
  ssl: url.includes("supabase.co") ? { rejectUnauthorized: false } : undefined,
});

(async () => {
  try {
    await client.connect();
    console.log("Выполняю 001_initial.sql …");
    await client.query(sql);
    console.log("Готово: таблицы и политики созданы.");
  } catch (e) {
    console.error(e.message);
    if (String(e.message).includes("already exists")) {
      console.error(
        "\nПохоже, миграция уже частично применена. Смотри текст ошибки выше или выполни SQL вручную в SQL Editor."
      );
    }
    process.exit(1);
  } finally {
    await client.end();
  }
})();
