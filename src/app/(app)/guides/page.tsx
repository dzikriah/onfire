import Link from "next/link";
import { countryGuides } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { ArrowRight } from "lucide-react";

export default function GuidesPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageHeader 
        title="Culture Guides"
        subtitle="Explore our database of cultural information and etiquette guidelines."
      />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-6xl">
            <p className="mb-6 text-lg text-muted-foreground">
                Explore our database of cultural information and etiquette guidelines for various countries to enhance your global understanding.
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(countryGuides).map(([slug, guide]) => (
                <Link href={`/guides/${slug}`} key={slug} className="group">
                <Card className="h-full transition-all group-hover:shadow-lg group-hover:-translate-y-1">
                    <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle>{guide.name}</CardTitle>
                        <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </div>
                    <CardDescription>
                        View etiquette and communication tips for {guide.name}.
                    </CardDescription>
                    </CardHeader>
                </Card>
                </Link>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
}
