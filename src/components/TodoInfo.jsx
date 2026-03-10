import { memo } from "react"

const TodoInfo = (props) => {
    const {
        total,
        done,
        onDeleteAllButtonClick
    } = props

    const hasTasks = total > 0

    return (
        <div className="todo__info">
            <div className="todo__total-tasks">Выполнено {done} из {total}</div>
            {hasTasks && (
                <button
                    onClick={onDeleteAllButtonClick}
                    className="todo__delete-all-button"
                    type="button">Удалить все</button>)
            }
        </div >
    )
}

export default memo(TodoInfo)