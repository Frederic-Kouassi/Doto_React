import { useEffect, useState } from "react"
import TodoItem from "./TodoItem"
import { Construction } from "lucide-react"

type Priority = "Urgente" | "Moyenne" | "Basse"

type Todo = {
  id: number
  text: string
  priority: Priority
}

export default function App() {
  const [input, setInput] = useState("")
  const [priority, setPriority] = useState<Priority>("Moyenne")

  const saved = localStorage.getItem("todos")
  const initialTodos: Todo[] = saved ? JSON.parse(saved) : []

  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [filter, setFilter] = useState<Priority | "tous">("tous")

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function addTodo() {
    if (!input.trim()) return

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority
    }

    setTodos([newTodo, ...todos])
    setInput("")
    setPriority("Moyenne")
  }

  const filtered =
    filter === "tous"
      ? todos
      : todos.filter((t) => t.priority === filter)

  const urgent = todos.filter((t) => t.priority === "Urgente").length
  const medium = todos.filter((t) => t.priority === "Moyenne").length
  const low = todos.filter((t) => t.priority === "Basse").length
  const total = todos.length

  function Deletetodo(id:number){

    const newtodo= todos.filter((todo) => todo.id!==id )
    setTodos(newtodo)
  }

  const [selectedTodo, setselectedTodo]= useState<Set<number>>(new Set())

  function troggleselectedTodo(id:number) {
    const newselected = new Set(selectedTodo)
    if (newselected.has(id)){
      newselected.delete(id)
    }else{
      newselected.add(id)
    }
     setselectedTodo(newselected)

  }

  function finishSelected()  {
    const newTodo = todos.filter((todo) => {
      if (selectedTodo.has(todo.id)){
        return false
      } else {
        return true
      }
    })

    setTodos(newTodo)
    setselectedTodo(new Set())

  }

  return (
    <div className="min-h-screen bg-base-200 flex justify-center py-10 px-4">
      <div className="w-full max-w-3xl bg-base-100 shadow-xl p-8 rounded-2xl space-y-6">

        <h1 className="text-3xl font-bold text-center"> TodoList with React</h1>

        <div className="flex items-center justify-between">
         <div className="flex gap-3">
          <input
            type="text"
            className="input input-bordered w-full"
            placeholder="Ajouter une tâche..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <select
            className="select select-bordered"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>

          <button className="btn btn-primary" onClick={addTodo}>
            Ajouter
          </button>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <button
            className={`btn btn-sm ${filter === "tous" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setFilter("tous")}
          >
            Tous ({total})
          </button>

          <button
            className={`btn btn-sm ${filter === "Urgente" ? "btn-error text-white" : "btn-ghost"}`}
            onClick={() => setFilter("Urgente")}
          >
            Urgente ({urgent})
          </button>

          <button
            className={`btn btn-sm ${filter === "Moyenne" ? "btn-warning text-white" : "btn-ghost"}`}
            onClick={() => setFilter("Moyenne")}
          >
            Moyenne ({medium})
          </button>

          <button
            className={`btn btn-sm ${filter === "Basse" ? "btn-accent text-white" : "btn-ghost"}`}
            onClick={() => setFilter("Basse")}
          >
            Basse ({low})
          </button>
          
        </div>
        <button
          className="btn btn-primary"
          disabled={selectedTodo.size ==0}
           onClick={finishSelected}
          >
            Finir la selection({selectedTodo.size})

           
          </button>
          
        </div>

        <div>
          {filtered.length > 0 ? (
            <ul className="divide-y divide-base-300">
              {filtered.map((todo) => (
                <li key={todo.id} className="py-3">
                  <TodoItem todo={todo} onDelete={() => Deletetodo(todo.id)} 
                  
                  isSelected={selectedTodo.has(todo.id)}
                  ontoggleselected= {troggleselectedTodo}
                    />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex justify-center items-center p-5 flex-col">
            <div className="">
              <Construction  strokeWidth={1} className="w-50 y-50 text-primary"/>
              <p className="text-sm">
                Aucune filtre pour ce tache
              </p>
              

            </div>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
