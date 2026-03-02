const SelectedCard = ({ player }) => {
  console.log(player);
  return (
    <div className="border-2 border-gray-500 flex justify-between items-center p-5 rounded-2xl">
      <div className="flex justify-evenly items-center gap-3">
        <img
          src="https://i.ibb.co.com/sBqTxpQ/Tamim-Iqbal.jpg"
          alt=""
          className="h-[80px] w-[80px] object-cover rounded-2xl"
        />
        <div>
          <h1 className="text-xl font-bold">Tamim Iqbal</h1>
          <p className="text-xs">Left-Hand-Bat</p>
        </div>
      </div>
      <div>
        <img src="https://i.ibb.co.com/99tLbwBx/Frame.png" alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;
