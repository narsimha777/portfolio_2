import Header from "./header";
import Cpp from "../img/C++.png";
import CSS from "../img/CSS.png";
import HTML from "../img/HTML.png";
import JS from "../img/JS.png";
import ReactJS from "../img/ReactJS.png";
import NodeJS from "../img/NODEJS.png";
import ExpressJS from "../img/expressJS.png";
import PGSQL from "../img/postgreSQL.png"

function Skills(){
    return (
    <div>
        <Header/>
        <h1 class='skhead'>SKILLS</h1>
        <div class='sk'>
            <ul class='sklist'>
                <li><img src={HTML} alt="NAN"/></li>
                <li><img src={JS} alt="NAN"/></li>
                <li><img src={CSS} alt="NAN"/></li>
                <li><img src={Cpp} alt="NAN"/></li>
                <li><img src={ReactJS} alt="NAN"/></li>
                <li><img src={NodeJS} alt="NAN"/></li>
                <li><img src={ExpressJS} alt="NAN"/></li>
                <li><img src={PGSQL} alt="NAN"/></li>
            </ul>
        </div>
    </div>
    )
}

export default Skills;