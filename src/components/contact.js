import Header from "./header";
import lin from "../img/linkedin.webp";
import whtapp from "../img/whtsplogo.png";
import mail from "../img/mailogo.png";
import git from "../img/github_logo.svg"

function Contacts(){
    return(
    <div>
        <Header/>
        <h1 class='skhead'>CONTACT</h1>
        <div class="clist">
            <p><b>Phone number:</b> +91-8328104664</p>
            <p><b>Email: </b>kandinarsimhareddy09@gmail.com</p>
        </div>
        <div class='sk'>
            <ul class='sklist'>
                <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox" target="_blank"><li><img src={mail} alt="nan"/></li></a>
                <a href="https://web.whatsapp.com/" target="_blank"><li><img src={whtapp} alt="nan"/></li></a>
                <a href="https://www.linkedin.com/in/kandi-narsimha-reddy-1b1260229/" target="_blank"><li><img src={lin} alt="nan"/></li></a>
                <a href="https://github.com/narsimha777" target="_blank"><li><img src={git} alt="nan"/></li></a>
            </ul>
        </div>
    </div>)
}

export default Contacts;