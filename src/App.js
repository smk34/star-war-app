import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Home from "./pages/Home";
import ListPage from "./pages/ListPage";
import Menu from "./components/Menu";

function App() {
  return (
    <Router>
      <Menu />
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/people" render={() => <ListPage resource="people" />} />
        <Route path="/planets" render={() => <ListPage resource="planets" />} />
        <Route path="/films" render={() => <ListPage resource="films" />} />
        <Route path="/species" render={() => <ListPage resource="species" />} />
        <Route path="/vehicles" render={() => <ListPage resource="vehicles" />} />
        <Route path="/starships" render={() => <ListPage resource="starships" />} />
      </Switch>
    </Router>
  );
}

export default App;
