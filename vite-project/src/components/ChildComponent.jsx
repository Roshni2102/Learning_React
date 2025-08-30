
function ChildComponent(props){
    console.log('props',props);
    
    return (
        <>
        <h2>This is child component</h2>
        <h2>{props.lunchbox}</h2>
        <h2>{props.drink}</h2>
        </>
    );
}

export default ChildComponent;