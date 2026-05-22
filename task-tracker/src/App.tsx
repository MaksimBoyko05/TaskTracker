import {useState} from 'react'
import './App.css'
import {TaskCard} from "./components/TaskCard.tsx";

export interface Task {
    id: string,
    title: string,
    status: 'todo' | 'in-progress' | 'done'
}

function App() {

    const [tasks, setTasks] = useState<Task[]>([
        {id: '1', title: 'Створити розмітку дошки', status: 'todo'},
        {id: '2', title: 'Вивчити типізацію useState', status: 'in-progress'},
        {id: '3', title: 'Розгорнути проєкт через Vite', status: 'done'}
    ]);
    return (
        <div>
            {
                tasks.map((task) => <TaskCard
                    key={task.id}
                    task={task}/>)
            }
        </div>
    )
}

export default App
