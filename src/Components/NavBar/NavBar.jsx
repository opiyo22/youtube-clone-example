import "./NavBar.css";
import MenuIcon from "../../assets/menu.png";
import logo from "../../assets/logo.png";
import Search from "../../assets/search.png";
import uploadIcon from "../../assets/upload.png";
import MoreIcon from "../../assets/more.png";
import NotificationIcon from "../../assets/notification.png";
import ProfileIcon from "../../assets/jack.png";
import { Link } from "react-router-dom";

const NavBar = ({ setSideBar }) => {
  return (
    <nav className="flex-div">
      <div className="nav-left flex-div">
        <img
          src={MenuIcon}
          alt="menu-icon"
          className="menu-icon"
          onClick={() => setSideBar((prev) => (prev === false ? true : false))}
        />
        <Link to="/">
          <img src={logo} alt="logo" className="logo" />
        </Link>
      </div>
      <div className="nav-middle flex-div">
        <div className="search-box flex-div">
          <input type="text" placeholder="Search" />
          <img src={Search} alt="search-icon" />
        </div>

        <div className="nav-right flex-div">
          <img src={uploadIcon} alt="upload" />

          <img src={MoreIcon} alt="moreicon" />

          <img src={NotificationIcon} alt="notification" />

          <img src={ProfileIcon} className="user-icon" alt="profileicon " />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
