
"use client";

import Link from "next/link";
import Image from "next/image";
import { scenarios } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";


export default function SimulationPage() {
  
  return (
    <div className="flex flex-1 flex-col">
      <PageHeader 
        title="Cultural Simulations"
        subtitle="Select a scenario to begin your cultural intelligence training."
      />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-4xl space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Choose a Scenario</CardTitle>
                    <CardDescription>Select a scenario to begin your cultural intelligence training.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                    {scenarios.map(scenario => {
                        const image = PlaceHolderImages.find(img => img.id === scenario.image);
                        return (
                             <Link href={`/simulation/${scenario.id}`} key={scenario.id} className="group block">
                                <Card className="h-full overflow-hidden transition-all group-hover:shadow-lg group-hover:-translate-y-1">
                                    {image && (
                                        <div className="relative h-40 w-full">
                                            <Image 
                                                src={image.imageUrl}
                                                alt={scenario.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="p-4">
                                        <h3 className="font-semibold text-lg">{scenario.title}</h3>
                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{scenario.description}</p>
                                        <Button variant="link" className="p-0 mt-2">
                                            Start Simulation <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </div>
                                </Card>
                            </Link>
                        )
                    })}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
