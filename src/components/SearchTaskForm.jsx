import Field from "./Field"

const SearchTaskForm = (props) => {
    const { searchQuery, setSearchQuary } = props

    return (
        <form className="todo__form"
            onSubmit={(e) => e.preventDefault()}>
            <Field className='todo__field' label='Поиск задачи' id='search-task' type='search' value={searchQuery} onInput={(e) => setSearchQuary(e.target.value)} />
        </form>
    )
}

export default SearchTaskForm