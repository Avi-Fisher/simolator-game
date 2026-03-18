import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from './pages/home/Home'
import Game from "./pages/game/Game"
import HowToPlay from './pages/how-to-play/HowToPlay'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/game' element={<Game/>}></Route>
          <Route path='/howtoplay' element={<HowToPlay/>}></Route>
          
        </Routes>


      </BrowserRouter>
    </>
  )
}

export default App
