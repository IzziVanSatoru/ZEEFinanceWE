import { useState } from "react";
import { loginWithGoogle, logout, auth } from "../libs/firebase";

const Login = () => {
  const [user, setUser] = useState(auth.currentUser);

  const handleLogin = async () => {
    const loggedInUser = await loginWithGoogle();
    if (loggedInUser) {
      setUser(loggedInUser);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="bg-slate-800 shadow-lg rounded-2xl p-8 w-full max-w-sm text-center border border-slate-700">
        <h1 className="text-2xl font-bold mb-6 tracking-wide">
          ZEEFinanceWE 💸
        </h1>

        {user ? (
          <div className="space-y-4">
            <img
              src={user.photoURL}
              alt="Profile"
              className="w-20 h-20 rounded-full mx-auto shadow-md border border-slate-600"
            />
            <p className="text-lg font-medium">Welcome, {user.displayName}</p>
            <button
              onClick={handleLogout}
              className="w-full py-2 rounded-lg bg-red-500 hover:bg-red-600 transition-colors font-medium"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogin}
            className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors font-medium"
          >
            Login with Google
          </button>
        )}
      </div>
    </div>
  );
};

export default Login;
