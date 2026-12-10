import './App.css';
import Navbar from './components/Navbar';
import { Routes, Route, useLocation } from 'react-router-dom';
import About from './pages/about';
import Art from './pages/art';
import Projects from './pages/projects';
import Fixations from './pages/fixations';
import Brainstorming from './pages/brainstorming';
import { AnimatePresence } from 'framer-motion';

function App() {
  const location = useLocation();
  const lastUpdated = process.env.REACT_APP_LAST_UPDATED;
  const formattedLastUpdated = lastUpdated
    ? new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(`${lastUpdated}T00:00:00Z`))
    : null;

  return (
    

    <div className="App-main">
      <Navbar />
      <AnimatePresence
        exitBeforeEnter
        onExitComplete={() => window.scrollTo(0, 0)}
      >
        <Routes key={location.pathname} location={location}>
          <Route path='/' element={<About/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/art' element={<Art/>} />
          <Route path='/projects' element={<Projects/>} />
          <Route path='/fixations' element={<Fixations/>} />
          <Route path='/fixations/brainstorming' element={<Brainstorming/>} />
          <Route path="*" element={ <p>404 Error</p> } />
        </Routes>
        </AnimatePresence>
      <footer className="site-footer">
        {lastUpdated && (
          <p>
            Last updated:{' '}
            <time dateTime={lastUpdated}>{formattedLastUpdated}</time>
          </p>
        )}
      </footer>
    </div>
  );
}

export default App;
