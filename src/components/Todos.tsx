import React, { useEffect,useState } from 'react'

export default function Todos(){
    let [todos, setTodos] = useState(["Visit Ooty","Book tickets","buy christmas tree"])
    let [ntd, setNtd] = useState("")
    
    /*to store existing todos in localstorage*/
    useEffect(()=>{
        const storedTodos = localStorage.getItem("todos")
        if(storedTodos){
            setTodos(JSON.parse(storedTodos))
        }
    }, [])
    /*to push new todo into existing array*/
    useEffect(() => {
        localStorage.setItem("todos",JSON.stringify(todos))
    }, [todos])

    const deleteTodo =(index: number) =>{
        setTodos(prev => prev.filter((_, i) => i !== index ))
    }

    return(
        <div className="m-2 p-2 border">
            <h1 className="text-2xl">Todos</h1>
           <input type ="text" className=" border m-3 p-2" onChange={(ev) =>{setNtd(ev.target.value)}} />
           <button className="border rounded m-2 p-2 bg-green-200" onClick={()=> setTodos([...todos,ntd])}>Add Todo</button>
           <ul className="p-2">
            {
            todos.map((todo, index) => 
             <li className="list-disc  list-inside">{todo}
             <button 
             onClick= {() => deleteTodo(index)}
             className="m-1 p-1 border rounded bg-gray-300"
             >
                {/*delete icon*/}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z" />
                </svg>
             </button>
             </li>)
            }
           </ul>
        </div>
    )
}