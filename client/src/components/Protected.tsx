import React, { useEffect } from "react";
import axios from "axios";

const ProtectedComponent = ({ token }) => {
  const [data, setData] = React.useState([]);
  useEffect(() => {
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const fetchProtectedData = async () => {
      try {
        const response = await axios.get(
          import.meta.env.VITE_BACKEND_API,
          config
        );
        setData(response.data);
      } catch (error) {
        console.error("Error fetching protected data:", error);
      }
    };

    fetchProtectedData();
  }, []);

  const handleLogout = () => {
    const keycloakLogoutUrl = `${import.meta.env.VITE_KEYCLOAK_URL}/realms/${
      import.meta.env.VITE_KEYCLOAK_REALM
    }/protocol/openid-connect/logout`;
    const redirectUri = "http://localhost:3000";

    const logoutUrl = `${keycloakLogoutUrl}?redirect_uri=${encodeURIComponent(
      redirectUri
    )}`;

    window.location.href = logoutUrl;
  };

  return (
    <>
      <div>protected</div>

      {data.map((item) => {
        return (
          <div key={item}>
            <h3>{item}</h3>
          </div>
        );
      })}

      <button onClick={handleLogout}>logout</button>
    </>
  );
};

export default ProtectedComponent;
