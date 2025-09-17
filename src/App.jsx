import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [selectedLibrary, setSelectedLibrary] = useState(null);
  const [libPassword, setLibPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (credentials.username === "admin" && credentials.password === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid username or password");
    }
  };

  const libraryPasswords = {
    medical: "med123",
    education: "edu123",
    secondary: "sec123",
  };

  const libraryLinks = {
    medical: "https://your-medical-library-link.com",
    education: "https://your-education-library-link.com",
    secondary: "https://your-secondary-library-link.com",
  };

  const handleLibraryAccess = (e) => {
    e.preventDefault();
    if (libPassword === libraryPasswords[selectedLibrary]) {
      window.open(libraryLinks[selectedLibrary], "_blank");
      setSelectedLibrary(null);
      setLibPassword("");
    } else {
      alert("Wrong password for this library!");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-700">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
          <h2 className="text-2xl font-bold text-center mb-6">IMATAA E-LIBRARY</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">Welcome to IMATAA E-LIBRARY</h1>
      <div className="grid gap-6 md:grid-cols-3 w-full max-w-4xl">
        <button onClick={() => setSelectedLibrary("medical")} className="bg-white shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
          <h2 className="text-xl font-semibold">Medical & Nursing Library</h2>
        </button>
        <button onClick={() => setSelectedLibrary("education")} className="bg-white shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
          <h2 className="text-xl font-semibold">Education Teaching Library</h2>
        </button>
        <button onClick={() => setSelectedLibrary("secondary")} className="bg-white shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
          <h2 className="text-xl font-semibold">Secondary Education Library</h2>
        </button>
      </div>

      {selectedLibrary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">
              Enter password for{" "}
              {selectedLibrary === "medical" ? "Medical & Nursing Library" : selectedLibrary === "education" ? "Education Teaching Library" : "Secondary Education Library"}
            </h2>
            <form onSubmit={handleLibraryAccess} className="space-y-4">
              <input
                type="password"
                placeholder="Library Password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
                value={libPassword}
                onChange={(e) => setLibPassword(e.target.value)}
              />
              <div className="flex justify-between">
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Open</button>
                <button type="button" onClick={() => setSelectedLibrary(null)} className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;