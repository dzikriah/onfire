import { notFound } from "next/navigation";
import { countryGuides } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CountryGuidePage({ params }: { params: { country: string } }) {
  const guide = (countryGuides as any)[params.country];

  if (!guide) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader 
        title={`${guide.name} Culture Guide`}
        subtitle={`Key etiquette and communication styles for ${guide.name}.`}
      />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-4xl space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Key Etiquette & Communication Styles</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {guide.etiquette.map((item: any, index: number) => (
                            <div key={item.title}>
                                <h3 className="font-semibold text-lg">{item.title}</h3>
                                <p className="text-muted-foreground mt-1">{item.description}</p>
                                {index < guide.etiquette.length - 1 && <Separator className="mt-4"/>}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
    return Object.keys(countryGuides).map(country => ({ country }));
}
