import TodoItem from "./TodoItem"
import { memo } from "react"

const TodoList = (props) => {
    const { tasks = [], onDeleteTaskButtonClick, onTaskCompleteChange, filteredTask, firstInCompleteTaskRef, firstInCompleteTaskId } = props

    const hasTasks = tasks.length > 0
    const isEmptyFilteredTasks = filteredTask?.length === 0

    if (!hasTasks) {
        return <div className="todo__empty-message">Нет задач</div>
    }

    if (hasTasks && isEmptyFilteredTasks) {
        return <div className="todo__empty-message">Нет нужных задач</div>
    }

    return (
        <ul className="todo__list">
            {(filteredTask ?? tasks).map((task) => (
                <TodoItem
                    className='todo__item'
                    key={task.id}
                    ref={task.id === firstInCompleteTaskId ? firstInCompleteTaskRef : null}
                    onDeleteTaskButtonClick={onDeleteTaskButtonClick}
                    onTaskCompleteChange={onTaskCompleteChange}
                    {...task}
                />
            ))}
        </ul>
    )
}

export default memo(TodoList)