import { NavLink } from "react-router";


const Navbar = () => {
    return (
        <nav>
            <NavLink to="/" end>
                Anasayfa
            </NavLink>
            <NavLink to="/haberler">
                Haberler
            </NavLink>
            <NavLink to="/todos">
                Yapılacaklar
            </NavLink>
        </nav>
    );
}

export default Navbar;
