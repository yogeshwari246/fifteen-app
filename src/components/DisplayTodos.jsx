
import React from 'react'
import Todo from './Todo'

const DisplayTodos = () => {

    const allTodos = [
        {
            id: 1,
            text: 'Go to market',
            status: false
        },
        {
            id: 2,
            text: 'Go to Temple',
            status: false
        },
        {
            id: 3,
            text: 'Read a book',
            status: false
        },
    ]

    return (
        <div>
            {
                allTodos.map(t => <Todo key={t.id} todo={t} />)
            }
        </div>
    )
}

export default DisplayTodos