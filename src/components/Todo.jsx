import { useState, useEffect } from "react"
import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import TodoInfo from "./TodoInfo"
import TodoList from "./TodoList"

const Todo = () => {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks')

        if (savedTasks) {
            return JSON.parse(savedTasks)
        }

        return [
            { id: 'task-1', title: 'Купить молоко', isDone: false },
            { id: 'task-2', title: 'Погладить кота', isDone: true }
        ]
    })

    const [newTaskTitle, setNewTaskTitle] = useState('')

    const [searchQuery, setSearchQuary] = useState('')

    const deleteAllTasks = () => {
        const isConfirm = confirm('Вы правда хотите удалить все задачи?')

        if (isConfirm) {
            setTasks([])
        }
    }

    const deleteTask = (taskId) => {
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        )
    }

    const toggleTaskComplete = (taskId, isDone) => {
        setTasks(
            tasks.map((task) => {
                if (task.id === taskId) {
                    return { ...task, isDone }
                }
                return task
            })
        )
    }

    const addTask = () => {
        if (newTaskTitle.trim().length > 0) {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString,
                title: newTaskTitle,
                isDone: false
            }
            setTasks([...tasks, newTask])
            setNewTaskTitle('')
            setSearchQuary('')
        }
    }

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const clearSearchQuary = searchQuery.trim().toLocaleLowerCase()
    const filteredTask = clearSearchQuary.length > 0 ? tasks.filter(({ title }) => title.toLocaleLowerCase().includes(clearSearchQuary)) : null

    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>
            <AddTaskForm addTask={addTask} newTaskTitle={newTaskTitle} setNewTaskTitle={setNewTaskTitle} />
            <SearchTaskForm searchQuery={searchQuery} setSearchQuary={setSearchQuary} />
            <TodoInfo total={tasks.length} done={tasks.filter(({ isDone }) => isDone).length} onDeleteAllButtonClick={deleteAllTasks} />
            <TodoList tasks={tasks} filteredTask={filteredTask} onDeleteTaskButtonClick={deleteTask} onTaskCompleteChange={toggleTaskComplete} />
            <div className="todo__empty-message"></div>
        </div>
    )
}

export default Todo