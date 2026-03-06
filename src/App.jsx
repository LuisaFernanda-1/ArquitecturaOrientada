import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

//Componentes
import Saludar from './playgraund/componet' 
import HomeHooks from './playgraund/HomeHooks'
import HookUserState from './playgraund/HookUserState'
import HookUserNavigate from './playgraund/HookUserNavigate'


function App() {
  return (
    <>
    <h1>Luisa Ovallos</h1>
    <Saludar/>
    <HomeHooks/>
    <HookUserState/>
    <HookUserNavigate/>
     
    </>
  )
}

export default App
