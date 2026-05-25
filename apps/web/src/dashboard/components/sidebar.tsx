"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/shared/lib/utils";
import { useNavigation } from "../hooks/use-navigation";
import { appConfig } from "@/core/config/app.config";

export function Sidebar() {
  const pathname = usePathname();
  const { core, pluginSections } = useNavigation();

  return (
    <aside className="hidden h-full w-64 flex-shrink-0 flex-col border-r border-border bg-card lg:flex">
      <div className="flex h-16 items-center border-b border-border px-5">
        <Link href="/dashboard" className="font-semibold text-foreground">
          {appConfig.name}
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        <NavGroup title="Main" items={core} pathname={pathname} />
        {pluginSections.map((section) => (
          <NavGroup
            key={section.title}
            title={section.title}
            items={section.items}
            pathname={pathname}
          />
        ))}
      </nav>
    </aside>
  );
}

function NavGroup({
  title,
  items,
  pathname,
}: {
  title: string;
  items: Array<{ id: string; label: string; href: string; icon: React.ComponentType<{ className?: string }> }>;
  pathname: string;
}) {
  if (items.length === 0) return null;

  return (
    <div className="mb-6">
      <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <li key={item.id}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
