import Intro from './intro';
import Header from './header';

function Applayout(){
    return (
    <div>
        <Header />
        <div class='introimg'>
            <Intro />
            <div class='phmy'></div>
        </div>
    </div>)
}

export default Applayout;