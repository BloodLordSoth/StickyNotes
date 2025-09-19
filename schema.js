import Database from 'better-sqlite3'

const db = new Database('postData.db')

db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post TEXT NOT NULL
    )
`)

export default db