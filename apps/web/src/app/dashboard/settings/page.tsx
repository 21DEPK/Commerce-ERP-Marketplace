import { PageHeader } from "@/shared/components/layout/page-header";
import { Card } from "@/shared/components/ui/card";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Account and application preferences." />
      <Card>
        <p className="text-sm text-muted-foreground">
          Global settings (profile, notifications, API keys) connect to your backend via{" "}
          <code>core/api/endpoints.ts</code>.
        </p>
      </Card>
    </div>
  );
}
