import { useState } from 'react'

import './App.css'

function App() {
  let name = "Simran Gond"
  let loggedIn = true;
  let a = 10 ;
  let b = 2 ;


  return (
    <>
     <h1> Welcome to my second app...{name}</h1>
     <h1>{loggedIn ? "Login successful" :  "Login failed"}</h1>
     <h2>Sum ={a+b} </h2>
     <h2>Diff ={a-b} </h2>
     <h2>Multiply ={a*b} </h2>
     <h2>Div ={a/b} </h2>
     <h2>Mod = {a%b} </h2>
     <h2>Incr a = {++a} </h2>
     

    </>
  )
}

export default App
