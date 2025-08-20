import { NavLink } from "react-router-dom";
import ROUTES from "../routes";

function Header(){
    return(
        <div class="header">
            <ul class="hlist">
                <NavLink className="navs" to={ROUTES.Profile()}>PROFILE</NavLink>
                <NavLink className="navs" to={ROUTES.Projects()}>PROJECTS</NavLink>
                <NavLink className="navs" to={ROUTES.Skills()}>SKILLS</NavLink>
                <NavLink className="navs" to={ROUTES.Achievements()}>ACHIEVEMENTS</NavLink>
                <NavLink className="navs" to={ROUTES.Contact()}>CONTACT</NavLink>
            </ul>
        </div>
    )
}

export default Header;