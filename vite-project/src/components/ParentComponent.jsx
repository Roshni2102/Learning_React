import ChildComponent from "./ChildComponent";


function ParentComponent(){
    return (
        <>
        <h1>This is parent component</h1>
        <ChildComponent lunchbox = 'lunch' drink = 'water'/>
        </>
    );
}

export default ParentComponent;