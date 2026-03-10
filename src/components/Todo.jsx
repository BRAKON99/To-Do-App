import { useState, useEffect, useRef, useCallback, useMemo } from "react"
import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import TodoInfo from "./TodoInfo"
import TodoList from "./TodoList"
import Button from "./Button"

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

    const newTaskInputRef = useRef(null)
    const firstInCompleteTaskRef = useRef(null)
    const firstInCompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id

    const deleteAllTasks = useCallback(() => {
        const isConfirm = confirm('Вы правда хотите удалить все задачи?')

        if (isConfirm) {
            setTasks([])
        }
    }, [])

    const deleteTask = useCallback((taskId) => {
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        )
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId, isDone) => {
        setTasks(
            tasks.map((task) => {
                if (task.id === taskId) {
                    return { ...task, isDone }
                }
                return task
            })
        )
    }, [tasks])

    const addTask = useCallback(() => {
        if (newTaskTitle.trim().length > 0) {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString,
                title: newTaskTitle,
                isDone: false
            }
            setTasks((prevTasks) => [...prevTasks, newTask])
            setNewTaskTitle('');
            setSearchQuary('');
            newTaskInputRef.current.focus();
        }
    }, [newTaskTitle])

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    useEffect(() => {
        newTaskInputRef.current.focus()
    }, [])

    const filteredTask = useMemo(() => {
        const clearSearchQuary = searchQuery.trim().toLocaleLowerCase()

        clearSearchQuary.length > 0 ? tasks.filter(({ title }) => title.toLocaleLowerCase().includes(clearSearchQuary)) : null
    }, [searchQuery, tasks])

    const doneTasks = useMemo(() => {
        return tasks.filter(({ isDone }) => isDone).length
    }, [tasks])

    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>
            <AddTaskForm addTask={addTask}
                newTaskTitle={newTaskTitle}
                setNewTaskTitle={setNewTaskTitle}
                newTaskInputRef={newTaskInputRef}
            />
            <SearchTaskForm
                searchQuery={searchQuery}
                setSearchQuary={setSearchQuary}
            />
            <TodoInfo
                total={tasks.length}
                done={doneTasks}
                onDeleteAllButtonClick={deleteAllTasks}
            />
            <Button onClick={() => firstInCompleteTaskRef.current?.scrollIntoView({ behavior: 'smooth' })}>Покажи первую выполенную задачу</Button>
            <TodoList
                tasks={tasks}
                filteredTask={filteredTask}
                firstInCompleteTaskRef={firstInCompleteTaskRef}
                firstInCompleteTaskId={firstInCompleteTaskId}
                onDeleteTaskButtonClick={deleteTask}
                onTaskCompleteChange={toggleTaskComplete}
            />
            <div className="todo__empty-message"></div>
        </div>
    )
}

export default Todo