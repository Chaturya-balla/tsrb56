import React, { useState } from 'react'

export default function Counter(){
    let [count, setCount] = useState(0)
    return(
        <div className="p-2 border">
            <h2 className='text-2xl'>Counter:{count}</h2>
            <button className="p-2 m-2 bg-blue-200 border" onClick = {() => setCount(count + 1)}>Increment</button>
            <button className="p-2 m-2 bg-pink-200 border" onClick = {() => setCount(count - 1)}>Decrement</button>
        </div>
    )
}