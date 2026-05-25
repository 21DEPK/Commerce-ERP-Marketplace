"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/auth/hooks/use-auth";
import { ROLES } from "@/core/permissions/constants";
import type { Role } from "@/types";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card } from "@/shared/components/ui/card";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum([ROLES.CUSTOMER, ROLES.SELLER, ROLES.ADMIN]),
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser, isLoading, error } = useAuth();

  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: ROLES.CUSTOMER },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    await registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role as Role,
    });
    router.push("/dashboard");
  });

  return (
    <Card>
      <h1 className="text-2xl font-bold">Create account</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Name</label>
          <Input {...form.register("name")} error={form.formState.errors.name?.message} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Email</label>
          <Input type="email" {...form.register("email")} error={form.formState.errors.email?.message} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Password</label>
          <Input type="password" {...form.register("password")} error={form.formState.errors.password?.message} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Role</label>
          <select
            {...form.register("role")}
            className="flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm"
          >
            <option value={ROLES.CUSTOMER}>Customer</option>
            <option value={ROLES.SELLER}>Seller</option>
            <option value={ROLES.ADMIN}>Admin</option>
          </select>
        </div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" className="w-full" isLoading={isLoading}>
          Register
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
