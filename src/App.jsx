import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";

const fetchPlayers = async () => {
  const res = await fetch('./players.json')
  return res.json();
}

 const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] =useState(true);
  const [availableBalance, setAvailableBalance] = useState(600000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  // console.log(purchasedPlayers)

 
  return (
    <>
    <Navbar availableBalance = {availableBalance}></Navbar>
    {/* <Hero></Hero> */}
    
    <div className="max-w-[1200px] mx-auto flex justify-between items-center my-3">
      <h1 className="font-bold text-2xl">Available Players</h1>
      <div className="font-bold">
        <button className={`btn py-2 px-3 border-1 border-gray-400 rounded-l-2xl border-r-0 ${toggle === true ? "bg-[#E7FE29]" : ""}`} onClick={() => setToggle(true)}>Available</button>
        <button className={`btn py-2 px-3 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? "bg-[#E7FE29]": ""}`} onClick={() => setToggle(false)}>Selected<span>(0)</span></button>
      </div>
    </div>
    {
      toggle === true ? <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <AvailablePlayers setAvailableBalance={setAvailableBalance} playersPromise={playersPromise} availableBalance={availableBalance} setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers={purchasedPlayers}></AvailablePlayers>
    </Suspense> : <SelectedPlayers purchasedPlayers ={purchasedPlayers}></SelectedPlayers>
    }
    </>
  );
}

export default App;
