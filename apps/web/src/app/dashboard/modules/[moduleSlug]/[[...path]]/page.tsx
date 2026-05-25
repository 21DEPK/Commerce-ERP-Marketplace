import { ModuleRenderer } from "@/core/module-loader/module-renderer";

interface ModulePageProps {
  params: Promise<{
    moduleSlug: string;
    path?: string[];
  }>;
}

export default async function DynamicModulePage({ params }: ModulePageProps) {
  const { moduleSlug, path } = await params;
  const pagePath = path?.join("/") ?? "";

  return <ModuleRenderer moduleSlug={moduleSlug} pagePath={pagePath} />;
}
