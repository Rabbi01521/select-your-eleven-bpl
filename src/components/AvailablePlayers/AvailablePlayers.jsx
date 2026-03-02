import { use } from "react";

import PlayerCard from "../PlayerCard/PlayerCard";

// {id: 1, player_name: 'Shakib Al Hasan', player_image: 'https://i.ibb.co.com/Cp4g5cPq/shakib-al-hasan.jpg', rating: 9.2, player_country: 'Bangladesh', …}

const AvailablePlayers = ({ playersPromise, setAvailableBalance,availableBalance, purchasedPlayers, setPurchasedPlayers }) => {
  const playersData = use(playersPromise);
  // console.log(playersData);
  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
      {playersData.map((player) => (
        <PlayerCard availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} setPurchasedPlayers ={setPurchasedPlayers} purchasedPlayers={purchasedPlayers} player={player} key={player.id}></PlayerCard>
      ))}
    </div>
  );
};

export default AvailablePlayers;
