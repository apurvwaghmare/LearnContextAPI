import React  from "react";
import "./App.css";
import Home from "./Components/Home";
import  Provider  from "./Context/User";

function App() {
  return (
    <Provider>
      <div className="app">
        <h1>Hey i am App</h1>
        <Home />
      </div>
    </Provider>
  );
}

export default App;

