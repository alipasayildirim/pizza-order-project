import { useState } from "react";
import reactLogo from "./assets/react.svg";
import workintech from "/workintech.svg";
import "./App.css";
import Home from "./pages/Home";
import MainLayout from "./components/layout/MainLayout";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Order from "./pages/Order";
import Success from "./pages/Success";

function App() {
  return (
    <Router>
      <MainLayout>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/order" component={Order} />
          <Route path="/success" component={Success} />
        </Switch>
      </MainLayout>
    </Router>
  );
}

export default App;
