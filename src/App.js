import Navbar from './components/NavBar/navbar';
import Introduction from './components/Introduction/introduction';
import Skills from './components/Skills/skills';
import Projects from './components/Projects/projects';
import './App.css';
import Certificates from './components/Certificates/certificates';
import Contact from './components/Contact/contact';
import Footer from './components/Footer/footer';

function App() {
  
  return (
    <div >
      <Navbar></Navbar>
      <Introduction ></Introduction>
      <Skills></Skills>
      <Projects></Projects>
      <Certificates></Certificates>
      <Contact></Contact>
      <Footer></Footer>
    </div>
  );
}

export default App;
