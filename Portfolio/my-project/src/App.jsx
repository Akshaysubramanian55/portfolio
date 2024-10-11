import About from "./components/About/About"
import { BrowserRouter as Router, Route, Routes, Link, useParams, } from 'react-router-dom';
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Project from "./components/Project/Project";
import Experience from "./components/Experience/Experience";
function App() {


  return (
    <Router>
      <div>


        <Routes>
          <Route path="/" exact element={<About/>}/>
         <Route path="/education" exact element={<Education/>}/>
         <Route path="/contact" exact element={<Contact/>}/>
         <Route path="/project" exact element={<Project/>}/>
         <Route path="/experience" exact element={<Experience/>}/>
        </Routes>

      </div>


    </Router>

  )
}

export default App
