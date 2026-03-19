import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from './pages/home/Home'
import Game from "./pages/game/Game"
import HowToPlay from './pages/how-to-play/HowToPlay'
import Score from './pages/score/Score'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/game' element={<Game/>}></Route>
          <Route path='/howtoplay' element={<HowToPlay/>}></Route>
          <Route path='/score' element={<Score/>}></Route>
          
        </Routes>


      </BrowserRouter>
    </>
  )
}

export default App
