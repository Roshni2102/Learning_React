

function Image(props){
    return(
        <>
        <img src={props.img} alt="my image" width={props.size} height={props.size}/>
        
        </>
    )
}

export default Image;