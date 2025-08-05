import { useState } from "react";

import "./App.css";
import useAuth from "./hooks/useAuth";
import PublicComponent from "./components/public";
import ProtectedComponent from "./components/Protected";

function App() {
  const [isLogin, token] = useAuth();
  return (
    <>
      <div className="App">
        <h1>Keycloak First</h1>
        <p>Welcome to the Keycloak First App!</p>
      </div>

      {isLogin ? <ProtectedComponent token={token} /> : <PublicComponent />}
    </>
  );
}

export default App;
