import Keycloak from "keycloak-js";
import React, { useEffect, useState, useRef } from "react";

const useAuth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [token, setToken] = useState("");
  const isRun = useRef(false);

  console.log("Initializing Keycloak...", import.meta.env.VITE_KEYCLOAK_URL);

  useEffect(() => {
    if (isRun.current) return;
    isRun.current = true;

    const client = new Keycloak({
      url: import.meta.env.VITE_KEYCLOAK_URL,
      realm: import.meta.env.VITE_KEYCLOAK_REALM,
      clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
    });

    client
      .init({ onLoad: "login-required" })
      .then((authenticated) => {
        setIsLogin(authenticated);
        setToken(client.token ?? "");
      })
      .catch((error) => {
        console.error("Keycloak initialization error:", error);
        setIsLogin(false);
      });
  }, []);

  return [isLogin, token];
};

export default useAuth;
