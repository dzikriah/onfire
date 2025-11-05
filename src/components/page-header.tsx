import { SidebarTrigger } from "@/components/ui/sidebar";

type PageHeaderProps = {
  title: string;
};

export function PageHeader({ title }: PageHeaderProps) {
  return (
    <div className="flex items-center gap-4 p-4 pb-0 md:p-6 md:pb-0">
      <SidebarTrigger className="md:hidden" />
      <h1 className="flex-1 text-2xl font-bold tracking-tight">{title}</h1>
    </div>
  );
}
