import { useState } from 'react'
import{Button, ButtonBase} from "@mui/material"
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Login from './pages/Login/LoginPage';
import Register from './pages/Register/RegisterPage';
import ErrorPage from './pages/ErrorPage/ErrorPage';

function App() {

  return (
    <>
    <BrowserRouter>
        <Routes>
            <Route path='/login' element={<Login/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='*' element={<ErrorPage/>}/>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
