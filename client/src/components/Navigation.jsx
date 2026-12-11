import { Link } from "react-router";

export default function Navigation() {
  return (
    <nav>
      <ul>
        <li className="nav-link">
          <Link to="/">Details</Link>
        </li>
        <li className="nav-link">
          <Link to="/photos">Photos</Link>
        </li>
        <li className="nav-link">
          <Link to="/faq">Q+A</Link>
        </li>
      </ul>
    </nav>
  );
}