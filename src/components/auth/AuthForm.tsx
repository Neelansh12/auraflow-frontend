"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "./AuthProvider";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const { user, isLoading, login, signup } = useAuth();
  const isSignup = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/dashboard");
    }
  }, [isLoading, user, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      if (isSignup) {
        await signup({ name, email, username, password });
      } else {
        await login(username, password);
      }
      router.replace("/dashboard");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to authenticate. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-card/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to AuraFlow
        </Link>

        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">AuraFlow</p>
            <h1 className="text-2xl font-semibold tracking-tight">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <label className="block space-y-1.5 text-sm font-medium">
                Name
                <Input
                  autoComplete="name"
                  maxLength={80}
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                Email
                <Input
                  autoComplete="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
            </>
          )}

          <label className="block space-y-1.5 text-sm font-medium">
            {isSignup ? "Username" : "Username or email"}
            <Input
              autoComplete={isSignup ? "username" : "username"}
              maxLength={254}
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder={isSignup ? "Choose a unique username" : "Enter your username or email"}
            />
          </label>

          <label className="block space-y-1.5 text-sm font-medium">
            Password
            <Input
              autoComplete={isSignup ? "new-password" : "current-password"}
              type="password"
              minLength={isSignup ? 8 : undefined}
              maxLength={128}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error && (
            <p role="alert" className="rounded-lg border border-white/15 bg-white/[0.05] p-3 text-sm text-foreground">
              {error}
            </p>
          )}

          <Button type="submit" className="h-11 w-full rounded-xl" disabled={isSubmitting}>
            {isSubmitting ? "Please wait..." : isSignup ? "Create account" : "Login"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isSignup ? "Already have an account?" : "New to AuraFlow?"}{" "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="font-semibold text-foreground underline-offset-4 hover:underline"
          >
            {isSignup ? "Login" : "Create an account"}
          </Link>
        </p>
      </section>
    </main>
  );
}
