const SRV = 'http://127.0.0.1:3000'

export async function getNotes() {
    const result = await fetch(`${SRV}/notes`, {
        method: 'GET'
    })

    if (!result.ok) {
        throw new Error('Не удалось загрузить заметки')
    }

    return await result.json()
}

export async function createNote(note) {
    const result = await fetch(`${SRV}/notes`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(note)
    })

    if (!result.ok) {
        throw new Error('Не удалось создать заметку')
    }

    return await result.json()
}

export async function updateNote(id, description) {
    const result = await fetch(`${SRV}/notes/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ description })
    })

    if (!result.ok) {
        throw new Error('Не удалось сохранить заметку')
    }
}