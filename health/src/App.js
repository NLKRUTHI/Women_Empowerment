import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Gynecology from './components/Gynecology';
import MaternityCare from './components/MaternityCare';
import MentalHealth from './components/MentalHealth';
import Nutrition from './components/Nutrition';
import Fitness from './components/Fitness';
import ScreeningDiagnostics from './components/ScreeningDiagnostics';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/gynecology" component={Gynecology} />
          <Route path="/maternity-care" component={MaternityCare} />
          <Route path="/mental-health" component={MentalHealth} />
          <Route path="/nutrition" component={Nutrition} />
          <Route path="/fitness" component={Fitness} />
          <Route path="/screening-diagnostics" component={ScreeningDiagnostics} />
        </Switch>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
