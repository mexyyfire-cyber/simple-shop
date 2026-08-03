"use client";

import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "simple-shop-users";
const SESSION_KEY = "simple-shop-session";

// NOTE: This is a simple client-side demo auth for learning/demo purposes only.
// It stores users in the browser's localStorage and does NOT hash passwords
// or protect against tampering. Do not use this approach in production —
// use a real backend with a database and hashed passwords instead.

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const session = window.localStorage.getItem(SESSION_KEY);
      if (session) setUser(JSON.parse(session));
    } catch (e) {
      console.error(e);
    } finally {
      setLoaded(true);
    }
  }, []);

  function getUsers() {
    try {
      return JSON.parse(window.localStorage.getItem(USERS_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function signup(name, email, password) {
    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      return { success: false, message: "An account with that email already exists." };
    }
    const newUser = { name, email, password };
    users.push(newUser);
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
    const session = { name, email };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { success: true };
  }

  function login(email, password) {
    const users = getUsers();
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) {
      return { success: false, message: "Invalid email or password." };
    }
    const session = { name: found.name, email: found.email };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { success: true };
  }

  function logout() {
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loaded, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
