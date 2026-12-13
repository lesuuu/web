import { createServer } from 'node:http'
import {
    getNotes,
    createNote,
    updateNote
} from './db.js'

const PORT = 3000
const HOST = '127.0.0.1'

const server = createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, OPTIONS'
    )
    res.setHeader(
        'Access-Control-Allow-Headers',
        'Content-Type'
    )

    res.setHeader('Content-Type', 'application/json')

    if (req.method === 'OPTIONS') {
        res.writeHead(204)
        res.end()
        return
    }

    try {
        if (req.method === 'GET' && req.url === '/notes') {
            const { rows } = await getNotes()
            res.writeHead(200)
            res.end(JSON.stringify(rows))
            return
        }

        if (req.method === 'POST' && req.url === '/notes') {
            const buffers = []

            for await (const chunk of req) {
                buffers.push(chunk)
            }

            const note = JSON.parse(
                Buffer.concat(buffers).toString()
            )

            const result = await createNote(note)

            res.writeHead(201)
            res.end(JSON.stringify(result))
            return
        }

        if (
            req.method === 'PUT' &&
            req.url.startsWith('/notes/')
        ) {
            const id = Number(req.url.split('/')[2])

            const buffers = []

            for await (const chunk of req) {
                buffers.push(chunk)
            }

            const { description } = JSON.parse(
                Buffer.concat(buffers).toString()
            )

            await updateNote(id, description)

            res.writeHead(200)
            res.end(JSON.stringify({ status: true }))
            return
        }

        res.writeHead(404)
        res.end(JSON.stringify({
            error: 'Not Found'
        }))

    } catch (error) {
        console.error(error)

        res.writeHead(500)
        res.end(JSON.stringify({
            error: 'Internal Server Error'
        }))
    }
})

server.listen(PORT, HOST, () => {
    console.log(`Listening on http://${HOST}:${PORT}`)
})