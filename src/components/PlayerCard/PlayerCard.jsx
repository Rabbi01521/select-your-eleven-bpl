import { useState } from "react";
import flagImg from "../../assets/report-1.png";
import userImg from "../../assets/user-1.png";

const PlayerCard = ({ player, setAvailableBalance, availableBalance, purchasedPlayers, setPurchasedPlayers }) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleSeleced = (playerData) => {
    const playerPrice = parseInt(playerData.price.split("USD").join("").split(",").join(""));
    if(availableBalance < playerPrice){
      alert("Not enough coins!!!")
      return
    }
    setIsSelected(true);
    setAvailableBalance(
      availableBalance - playerPrice
    );

    setPurchasedPlayers([...purchasedPlayers, playerData]);
  };

  return (
    <div>
      <div key={player.id} className="card bg-base-100 shadow-sm p-4">
        <figure>
          <img
            // src={player.player_image}
            src={player["player_image"]}
            alt="Shoes"
            className="w-full h-[200px] object-cover"
          />
        </figure>
        <div className="mt-4">
          <div className="flex mr-2">
            <img className="w-[20px] h-[20px]" src={userImg} alt="" />
            <h2 className="card-title ml-2">{player.player_name}</h2>
          </div>
          <div className="flex justify-between mt-4 border-b-1 border-b-gray-500 pb-2">
            <div className="flex ">
              <img className="w-[20px] h-[20px]" src={flagImg} alt="" />
              <span className=" ml-2">{player.player_country}</span>
            </div>
            <span className="btn btn-disabled">{player.playing_role}</span>
          </div>

          <div className="flex justify-between py-2">
            <span className="font-bold">Rating</span>
            <span>{player.rating}</span>
          </div>

          <div className="flex justify-between py-2">
            <span className="font-bold">{player.batting_style}</span>
            <span>{player.bowling_style}</span>
          </div>
          <div className="card-actions mt-4 flex justify-between items-center">
            <p className="font-bold">Price: {player.price}</p>
            <button
              disabled={isSelected ? true : false}
              onClick={() => handleSeleced(player)}
              className="btn"
            >
              {isSelected ? "Selected" : "Choose Player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
