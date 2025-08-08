import { NavLink } from 'react-router-dom'
import logo from '../assets/yati-logo.png'
import {
    UserOutlined,
    ShoppingCartOutlined
} from '@ant-design/icons'
function Navbar() {

  return (
  <>
  <nav className="navbar navbar-expand-lg " data-bs-theme="dark">
  <div className="container-fluid">
    <NavLink className="navbar-brand" to="#">
      <img src={logo} alt='logo'/>
    </NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item dropdown">
          <NavLink className="nav-link  active dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Sales
          </NavLink>
          <ul className="dropdown-menu">
            <li><NavLink className="dropdown-item" to="#">Men Sale</NavLink></li>
            <li><NavLink className="dropdown-item" to="#">Women Sale</NavLink></li>
            <li><NavLink className="dropdown-item" to="#">Events</NavLink></li>
          </ul>
        </li>

        <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="/">New Arrivals</NavLink>
        </li>


        <li className="nav-item dropdown">
          <NavLink className="nav-link  active dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Men
          </NavLink>
          <ul className="dropdown-menu">
            <li><NavLink className="dropdown-item" to="#">Men Sale</NavLink></li>
            <li><NavLink className="dropdown-item" to="#">Women Sale</NavLink></li>
            <li><NavLink className="dropdown-item" to="#">Events</NavLink></li>
          </ul>
        </li>

        <li className="nav-item dropdown">
          <NavLink className="nav-link  active dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Women
          </NavLink>
          <ul className="dropdown-menu">
            <li><NavLink className="dropdown-item" to="#">Men Sale</NavLink></li>
            <li><NavLink className="dropdown-item" to="#">Women Sale</NavLink></li>
            <li><NavLink className="dropdown-item" to="#">Events</NavLink></li>
          </ul>
        </li>

        <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="/#service">Collections</NavLink>
        </li>
        

        <li className="nav-item">
          <NavLink className={'nav-link active'} to='https://wa.link/tzom43' rel='no-referrer' target='_blank'><UserOutlined style={{fontSize:"x-large"}}/></NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={'nav-link active'} to='https://wa.link/tzom43' rel='no-referrer' target='_blank'><ShoppingCartOutlined style={{fontSize:"x-large"}}/></NavLink>
        </li>

        
       

      </ul>
    </div>
  </div>
</nav>
    </>
  )
}

export default Navbar