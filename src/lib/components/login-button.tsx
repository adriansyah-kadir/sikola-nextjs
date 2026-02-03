"use client"
import { Button } from "@heroui/react";
import client from "../supabase/client";

export default function LoginButton() {
  return <Button onClick={() => client.auth.signInAnonymously()}>Login</Button>
}
