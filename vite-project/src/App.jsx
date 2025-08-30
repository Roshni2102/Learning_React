
import './App.css';
/*
import Header from "./components/Header";
import ParentComponent from './components/ParentComponent';
import Footer from "./components/Footer";
import Profile from './components/Profile.jsx';
*/
import PackingList from "./components/PackingList";
// import { useState } from "react";
// import TodoList from './components/TodoList';

function App() {

// const[name, setname]=useState('');
// const[email, setemail]=useState('');
/*
const todos = [
  "Buy milk", "Walk the dog", "Do laundry"
]; 
return <TodoList todos = {todos}/>;

const hasError = false;
  return (
    <div>
      {
        hasError ? <h1>Error occurred</h1> : <h1>All good</h1>
      }
    </div>
  );
const isLoggedIn = false;
  return (isLoggedIn && <h1>Welcome back!</h1>)
  //The logical AND remder nothing if the isLoggedIn is false.

const isLoggedIn = true;
  return (
    isLoggedIn ? <h1>Welcomeback!</h1> : <h1>Please sign in.</h1>
  );



  return (
    <>
     <Header/>
     <h1>Hello!</h1>
     <ParentComponent/>
     <Profile/>
     <Footer/>
    </>
    
  );
 
*/
 return (
  <>
  <PackingList message = "Hello I'm Learning React" />
  </>
)

}

export default App;
