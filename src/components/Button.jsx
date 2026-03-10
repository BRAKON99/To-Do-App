const Button = (props) => {
    const { type = 'button', className = '', children, onClick } = props

    return (
        <button onClick={onClick} className={`button ${className}`} type={type}>{children}</button>
    )
}

export default Button