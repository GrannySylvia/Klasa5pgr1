import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import styled from 'styled-components';
import './App.css'
import Welcome from "./Zadania/Welcome.jsx";
import Card from "./Zadania/Card.jsx";
import Button from "./Button.jsx";
import UserProfile from "./Zadania/UserProfile.jsx";

function App() {

  return (
    <>


        <Welcome/>
        <Card/>
        <Button/>
        <UserProfile/>
    </>


  )
}

export default App
