import Item from "./Item";
import {Items} from '../utils/mockdata.js'
import { useState } from "react";

function PackingList(props) {

    // let index = 0;

    const [index, setIndex] = useState(0);
    const [showMore, setShowMore] = useState(true);
    
    function handleClick () {
        // alert(props.message);
        console.log(index);
        index == 3 ? setIndex(0) : setIndex (index + 1);
        
    }

    function handleMoreClick(){
        setShowMore(!showMore);
    }
    const Item = Items[index];
    
    
return (
    <>
    <h1>
        List of Paking Items
    </h1>
    <h2>{Item.name}</h2>
    <img src={Item.url} alt="Packing Image" width={200} height={200}/>
    <h4>{!showMore && Item.email}</h4>
    {/* {Items.map(item => {
        return <Item key={item.id} data = {item}/>
    })}
    <button onClick={handleClick}>Click Me!</button><br />
    <button onClick={function handleClick() {
        alert ("Hii..!")
    }}>Inline button</button><br/> 
    <button onClick={() => {
        alert("by Arrow Function");
    }}>Click Me.!</button>  */}
    {/* pass an argument to an event handler */}
    <button onClick={handleClick}>Next</button>
    <button onClick={handleMoreClick}>{showMore ? "Show": "Hide"} More</button>
    
    </>
)                                                                                                                                                                                                                                   
}

export default PackingList;