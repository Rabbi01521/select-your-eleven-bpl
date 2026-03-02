import SelectedCard from "../SelectedCard/SelectedCard";

const SelectedPlayers = ({purchasedPlayers}) => {
    console.log(purchasedPlayers)
    return (
        <div className="max-w-[1200px] mx-auto">
            {
                purchasedPlayers.map(player =>{
                    <SelectedCard player={player} key={player.id}></SelectedCard>
                })
            }
        </div>
    );
};

export default SelectedPlayers;