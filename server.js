import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import db from './schema.js'

const app = express()
const PORT = 4000
app.use(cors())
app.use(express.json())
const __file = fileURLToPath(import.meta.url)
const __dir = path.dirname(__file)
app.use(express.static(path.join(__dir, 'frontend')))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dir, 'frontend', 'index.html'))
})

app.post('/posts', (req, res) => {
    const post = req.body.post

    if (!post) return res.sendStatus(401);

    try {
        const stmt = db.prepare('INSERT INTO posts (post) VALUES (?)')
        stmt.run(post)
        const record = db.prepare('SELECT * FROM posts WHERE post = ?').get(post)
        res.status(200).json({ id: record.id, post: record.post })
    }
    catch (e) {
        console.error(e)
        res.sendStatus(500)
    }
})

app.get('/posts', (req, res) => {
    const posts = db.prepare('SELECT * FROM posts').all()
    res.json({ posts })
})

app.delete('/posts/:id', (req, res) => {
    const id = req.params.id

    if (!id) return res.sendStatus(401);

    const file = db.prepare('DELETE FROM posts WHERE id = ?').run(id)
    res.sendStatus(204)
})

app.listen(PORT, () => {
    console.log(`Listening on localhost:${PORT}`)
})