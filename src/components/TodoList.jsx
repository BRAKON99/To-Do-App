import TodoItem from "./TodoItem"

const TodoList = (props) => {
    const { tasks = [], onDeleteTaskButtonClick, onTaskCompleteChange, filteredTask } = props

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
                    onDeleteTaskButtonClick={onDeleteTaskButtonClick}
                    onTaskCompleteChange={onTaskCompleteChange}
                    {...task}
                />
            ))}
        </ul>
    )
}

export default TodoList