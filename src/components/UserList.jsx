import React, { useEffect, useState } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 30 second loading spinner
    const timer = setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          setUsers(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 min-h-screen bg-center bg-cover bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: "url('/bg-image.webp')" }} // Make sure image.jpg is in /public
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black bg-opacity-80"></div>
      
      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-10 text-center drop-shadow-xl">
          Users List
        </h1>
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="w-16 h-16 bg-orange-400 rounded-full animate-bounce shadow-xl"></div>
          </div>
        ) : (
          <ul className="w-full space-y-6">
            {users.map((user) => (
              <li
                key={user.id}
                className="p-6 bg-white bg-opacity-20 backdrop-blur-lg rounded-xl shadow-xl cursor-pointer transition hover:bg-opacity-40 flex flex-col items-start"
              >
                <p className="text-2xl font-bold text-white">{user.name}</p>
                <p className="text-base text-gray-200">{user.email}</p>
                <p className="text-sm text-gray-300 italic">{user.company.name}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
