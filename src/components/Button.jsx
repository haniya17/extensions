function Button({ id, text, clickHandler }) {
    return (
        <>
            <div>
               <button onClick={clickHandler}>{text}</button> 
            </div>
        </>
    )
}

export default Button;