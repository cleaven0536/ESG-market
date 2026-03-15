"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setUser, mockLogin } from "@/lib/auth";

export function LoginClient({
  locale,
  dict,
}: {
  locale: string;
  dict: Record<string, string>;
}) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = mockLogin(username, password);
    setUser(user);
    router.push(`/${locale}/account`);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-medium text-emerald-800 mb-1">{dict.username}</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder={dict.placeholderUser}
          className="w-full border border-gray-300 rounded px-3 py-2 text-emerald-900"
        />
      </div>
      <div>
        <label className="block font-medium text-emerald-800 mb-1">{dict.password}</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={dict.placeholderPwd}
          className="w-full border border-gray-300 rounded px-3 py-2 text-emerald-900"
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium"
      >
        {dict.submit}
      </button>
    </form>
  );
}
