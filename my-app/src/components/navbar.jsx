import logo from "../assets/canvalogo.svg";
import "./styles/navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>

      <ul className="links">
        <li>
          <a href="#">Design</a>
        </li>
        <li>
          <a href="#">Product</a>
        </li>
        <li>
          <a href="#">Product</a>
        </li>
        <li>
          <a href="#">Plans</a>
        </li>
        <li>
          <a href="#">Business</a>
        </li>
        <li>
          <a href="#">Educaton</a>
        </li>
        <li>
          <a href="#">Health</a>
        </li>
      </ul>

      <div className="button_container">
        <button
          className="btn"
          style={{ backgroundColor: "purple", color: "white" }}
        >
          Sign-in
        </button>
        <button
          className="btn"
          style={{ backgroundColor: "White", color: "purple" }}
        >
          LOgin
        </button>
      </div>
    </nav>
  );
}
export default Navbar;
