"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState("user");
  const [password, setPassword] = useState("");

  function handleLogin() {
    if (role === "admin") {
      if (password !== "admin123") {
        alert("Wrong Password");
        return;
      }
    }

    localStorage.setItem("role", role);

    if (role === "admin") {
      router.push("/products");
    } else {
      router.push("/quote-builder");
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">

      <div className="border rounded-xl shadow p-8 w-96">

        <h1 className="text-2xl font-bold mb-6">
          Login
        </h1>

        <label>Role</label>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border w-full p-2 rounded mb-4"
        >
          <option value="user">User</option>

          <option value="admin">Admin</option>
        </select>

        {role === "admin" && (
          <>
            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="border w-full p-2 rounded mb-4"
            />
          </>
        )}

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Login
        </button>

      </div>

    </div>
  );
}