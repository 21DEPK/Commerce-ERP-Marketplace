import { Suspense } from "react";
import { Spinner } from "@/shared/components/ui/spinner";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <Suspense fallback={<Spinner className="mx-auto" />}>
      <LoginForm />
    </Suspense>
  );
}
