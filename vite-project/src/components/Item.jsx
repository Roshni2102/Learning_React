
function Item(props){

    return (
        <li>
            {props.data.name}
            {props.data.isPacked && "✔"}
        </li>
    );

/*
return <li>{props.isPacked ? props.name + "(Done)" : props.name}</li>

/*

    if (props.isPacked) {
        
    return null;
}else{
    return <li>{props.name}</li>;
}
*/
/*
    if (props.isPacked) {
        
    return 
        (
       <>
        <li>{props.name} (Done) </li>
       </>
        );
    
    
}else{
    return <li>{props.name}</li>;
}
    */
}

export default Item;