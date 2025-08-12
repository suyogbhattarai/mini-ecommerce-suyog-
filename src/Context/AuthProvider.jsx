import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const [loading, setLoading] = useState(false); // <-- loading state added

  const login = async (email, password) => {
    setLoading(true); // start loading
    try {
      const res = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) throw new Error("Invalid credentials");
      const data = await res.json();

      const accessToken = data.access_token;
      setToken(accessToken);
      localStorage.setItem("token", accessToken);

      const profileRes = await fetch("https://api.escuelajs.co/api/v1/auth/profile", {
        headers: { Authorization: `Bearer ${accessToken}` }
      });

      if (!profileRes.ok) throw new Error("Failed to fetch profile");
      const profileData = await profileRes.json();

      setUser(profileData);
      localStorage.setItem("user", JSON.stringify(profileData));

      setLoading(false); // stop loading on success
      return true;
    } catch (error) {
      console.error("Login error:", error);
      setLoading(false); // stop loading on error
      return false;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
