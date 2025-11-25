import { NavLink } from "react-router-dom"

export default function Header(){

  const Navlinks = [
  {
    name: "Home",
    path: "/"
  },
  {
    name: "Chi siamo",
    path: "/chisiamo"
  },
  {
    name: "Prodotto",
    path: "/prodotto"
  },


]
    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <a className="navbar-brand" href="#">Navbar</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>
  <div className="collapse navbar-collapse" id="navbarNav">
    <ul className="navbar-nav">
     {
      Navlinks.map((Link, index)=>(
        <li className="nav-item" key={index}>
          <NavLink to={Link.path} className="nav-link">
            {Link.name}
          </NavLink>
        </li>
      ))
     }
    </ul>
  </div>
</nav>
    )
}