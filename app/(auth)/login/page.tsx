import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <LoginForm />
      <p className="text-center text-sm text-slate-600">
        Need an account?{" "}
        <Link href="/register" className="font-semibold text-primary-700 hover:text-primary-800">
          Register here
        </Link>
      </p>
    </div>
  );
}
