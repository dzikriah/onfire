
import { notFound } from "next/navigation";
import Image from "next/image";
import { countryGuides } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PageHeader } from "@/components/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CountryGuidePage({ params }: { params: { country: string } }) {
  const guide = (countryGuides as any)[params.country];

  if (!guide) {
    notFound();
  }
  
  const heroImage = PlaceHolderImages.find(img => img.id === guide.image);

  return (
    <div className="flex flex-1 flex-col">
       {heroImage && (
        <div className="relative h-64 w-full">
            <Image
                src={heroImage.imageUrl}
                alt={guide.name}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}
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
                <CardContent className="space-y-4">
                    {guide.etiquette.map((item: any, index: number) => {
                       const itemImage = PlaceHolderImages.find(img => img.id === item.image);
                       return (
                        <div key={item.title}>
                           <Card className="overflow-hidden">
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {itemImage && (
                                    <div className="relative h-48 md:h-full">
                                        <Image
                                            src={itemImage.imageUrl}
                                            alt={item.title}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={itemImage.imageHint}
                                        />
                                    </div>
                                )}
                                <div className="p-6 md:col-span-2">
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-muted-foreground mt-2">{item.description}</p>
                                </div>
                             </div>
                           </Card>
                           {index < guide.etiquette.length - 1 && <Separator className="my-6"/>}
                        </div>
                       )
                    })}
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
