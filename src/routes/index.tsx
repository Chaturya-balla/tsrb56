import { createFileRoute } from '@tanstack/react-router'
import Counter from '@/components/Counter'
import Todos from '@/components/Todos'

export const Route = createFileRoute('/')({ component: App })

function App() {

  return (
    <div className="border m-2 p-2">
      <h1 className="">Hellooo Edupoly!</h1>
      <Counter></Counter>
      <Todos></Todos>
    </div>
  )
}
