"use client";

import { useRouter } from "next/navigation";
import { useAuthContext } from "@/context/AuthContext";
import { LoginFormValues } from "@/lib/types";

export function useAuth() {
  const { setUser } = useAuthContext();
  const router = useRouter();

  async function login(_data: LoginFormValues) {

    const response = await fetch("https://randomuser.me/api/?results=1&nat=us");
    const data = await response.json();

    const user = data.results[0];
    setUser(user);



    router.push("/dashboard");
  }

  function logout() {
    setUser(null);
    router.push("/auth");
  }

  return { login, logout };
}
