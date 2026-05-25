import Link from "next/link";
import { ArrowRight, Puzzle, Shield, Store } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <span className="text-lg font-semibold">Commerce Marketplace</span>
          <nav className="flex gap-4 text-sm">
            <Link href="/login" className="text-muted-foreground hover:text-foreground">
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-20">
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          Modular marketplace for sellers, customers, and admins
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Plugin-based shop modules — fruit, juice, cakes, ghee — with config-driven
          forms, JWT auth, and a scalable dashboard architecture.
        </p>
        <Link
          href="/login"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground"
        >
          Open dashboard
          <ArrowRight className="h-4 w-4" />
        </Link>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            { icon: Store, title: "Seller shops", desc: "Create shops and install vertical modules." },
            { icon: Puzzle, title: "Plugin modules", desc: "Fruit shop today — juice, cakes, ghee tomorrow." },
            { icon: Shield, title: "JWT + RBAC", desc: "Customer, seller, and admin roles with protected routes." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6">
              <Icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-sm text-muted-foreground">
          Demo: seller@demo.com / demo123 · admin@demo.com / demo123 · customer@demo.com / demo123
        </p>
      </main>
    </div>
  );
}
