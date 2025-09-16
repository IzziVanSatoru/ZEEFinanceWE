import { useEffect, useState } from "react";
import { auth } from "./libs/firebase";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Listen perubahan status login
    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen">
      {user ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;
