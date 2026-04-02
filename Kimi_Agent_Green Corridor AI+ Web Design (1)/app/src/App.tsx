import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import Solution from './sections/Solution';
import Features from './sections/Features';
import LiveSimulation from './sections/LiveSimulation';
import Hardware from './sections/Hardware';
import Impact from './sections/Impact';
import FutureScope from './sections/FutureScope';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <div id="problem">
          <Problem />
        </div>
        <Solution />
        <div id="features">
          <Features />
        </div>
        <LiveSimulation />
        <div id="hardware">
          <Hardware />
        </div>
        <div id="impact">
          <Impact />
        </div>
        <div id="future">
          <FutureScope />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
