import logo from './logo.svg';
import './App.css';
import Navbarr  from './components/Navbarr';
import Home from "./components/Home"
import { Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import Trailer from "./components/Trailer"
import { useState } from 'react';

function App() {
    const [moviebase, setmoviebase] = useState([
  {
    title: "Inception",
    description:
      "A skilled thief enters people's dreams to steal secrets, but is given a chance at redemption.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: 8.8,
    trailer:"https://youtu.be/YoHD9XEInc0?si=FXkpUo89Gf3Z0vkW"
  },
  {
    title: "Interstellar",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.6,
    trailer:"https://youtu.be/v2H1s9gj5DA?si=DWXd_EL1h6P0imnT"
  },
  {
    title: "The Dark Knight",
    description:
      "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 9.0,
    trailer:"https://youtu.be/iGx5a1ifSDs?si=qe5g4KBxnDbJfd3P"
  },
  {
    title: "Fight Club",
    description:
      "An office worker forms an underground fight club that evolves into something much more.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
    rating: 8.8,
    trailer:"https://youtu.be/chyRpj-971o?si=N7tozCr3R8b0C8Lc"
  },
  {
    title: "Parasite",
    description:
      "A poor family schemes to infiltrate a wealthy household with unexpected consequences.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    rating: 8.5,
    trailer:"https://youtu.be/5xH0HfJHsaY?si=g-HLEHj3GoVCE-ur"
  },
])
  return (
    <>
    <Navbarr/>
    <Routes>
      

      <Route path="/"  element={
        <Home moviebase={moviebase} setmoviebase={setmoviebase}/>}/>
      <Route path="/trailer/:title" element={<Trailer moviebase={moviebase}  />}/>

      
    </Routes>
    <Trailer/>


    </>
  );
}

export default App;
