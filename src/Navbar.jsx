import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MyLandingPage</div>
      <ul className="nav-list">
        <li><a href="#" className="nav-link">Home</a></li>
        <li><a href="#" className="nav-link">Services</a></li>
        <li><a href="#" className="nav-link">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
