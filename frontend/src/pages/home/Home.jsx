import React from 'react'
import "./Home.css"
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className='con-home'>

        <h1>Simoltor Game</h1>
        <Link to={"/game"}>Start Game</Link>
        <Link to={"/howtoplay"}>How To Play</Link>
        <Link to={"/score"}>Hige Score</Link>
        

    </div>
  )
}

export default Home