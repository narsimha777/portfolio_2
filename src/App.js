import './App.css';
import Applayout from './components/applayout';
import Projects from './components/project';

import {
  Route,
  BrowserRouter,
  Routes
} from "react-router-dom";
import Skills from './components/skills';
import Achievements from './components/achievements';
import Contacts from './components/contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Applayout/>} />
          <Route path='project' element={<Projects/>} />
          <Route path='skills' element={<Skills/>}/>
          <Route path='achievements' element={<Achievements/>}/>
          <Route path='contacts' element={<Contacts/>}/>
        {/* </Route> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
