import DemoCarousel from './carousel';
import Header from './header';

function Projects(){
    return (
    <div>
        <div class="header">
            <Header />
        </div>
        <h2 class="prohead">PROJECTS</h2>
        <div class="dc"><DemoCarousel/></div>
    </div>)
}

export default Projects;