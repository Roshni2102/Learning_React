function TodoList(porps){
    return(
        <ul>
            {porps.todos.map((todo)=>(
    <li>{todo}</li>
  )) }
        </ul>
    )
 
}

export default TodoList;