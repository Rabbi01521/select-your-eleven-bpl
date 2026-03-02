import CoinsIcon from "../../assets/Currency.png";
import Logo from "../../assets/logo.png";

const Navbar = ({availableBalance}) => {
  return (
    <div>
      {/* Header Section */}
      <div className="navbar max-w-[1200px] mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabindex="0" role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabindex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>Fixture</a>
              </li>
              <li>
                <a>Teams</a>
              </li>
              <li>
                <a>Schedules</a>
              </li>

              <div className="">
                <a className="btn">
                  <span>{availableBalance}</span>
                  <span>Coins</span>
                  <img className="w-[20px] h-[20px]" src={CoinsIcon} alt="" />
                </a>
              </div>
            </ul>
          </div>
          <a className="text-xl">
            <img className="w-[60px] h-[60px]" src={Logo} alt="" />
          </a>
        </div>
        <div className="navbar-end hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>Fixture</a>
            </li>
            <li>
              <a>Teams</a>
            </li>
            <li>
              <a>Schedules</a>
            </li>
          </ul>
          <div className="">
            <a className="btn">
              <span>{availableBalance}</span>
              <span>Coins</span>
              <img className="w-[20px] h-[20px]" src={CoinsIcon} alt="" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
