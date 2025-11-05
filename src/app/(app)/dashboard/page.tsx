"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { AlertCircle, BrainCircuit, Loader2, TrendingUp } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { progressData } from "@/lib/data";
import { getRecommendations, type RecommendationState } from "./actions";

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  const [recommendationState, setRecommendationState] = useState<RecommendationState | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleGetRecommendations = () => {
    startTransition(async () => {
      const result = await getRecommendations();
      setRecommendationState(result);
    });
  };

  const heroImage = PlaceHolderImages.find(img => img.id === 'dashboard-hero');

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader title="Your Dashboard" />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-6xl space-y-6">
          {heroImage && (
            <div className="relative mb-6 h-48 w-full overflow-hidden rounded-lg md:h-64">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h2 className="text-3xl font-bold text-white md:text-5xl">Track Your Growth</h2>
              </div>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {progressData.keyMetrics.map((metric) => (
              <Card key={metric.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  {metric.change && (
                    <p className="text-xs text-muted-foreground">
                      {metric.change.startsWith('+') ? <span className="text-green-500">{metric.change}</span> : metric.change} from last month
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance History</CardTitle>
                <CardDescription>Your simulation scores over the last 6 months.</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-64 w-full">
                  <BarChart accessibilityLayer data={progressData.scoreHistory}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="name"
                      tickLine={false}
                      tickMargin={10}
                      axisLine={false}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="score" fill="var(--color-score)" radius={4} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BrainCircuit className="text-primary" />
                  AI Personalization
                </CardTitle>
                <CardDescription>Get AI-powered recommendations based on your performance.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                {isPending && (
                  <div className="flex items-center justify-center rounded-lg border bg-background p-8">
                    <Loader2 className="mr-4 h-8 w-8 animate-spin text-primary" />
                    <p className="text-lg text-muted-foreground">Generating recommendations...</p>
                  </div>
                )}
                {recommendationState?.isError && !isPending && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{recommendationState.message}</AlertDescription>
                  </Alert>
                )}
                {recommendationState && !recommendationState.isError && !isPending && (
                  <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold">Summary</h3>
                        <p className="text-sm text-muted-foreground">{recommendationState.summary}</p>
                    </div>
                    <Separator />
                    <div>
                        <h3 className="font-semibold">Recommendations</h3>
                        <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground space-y-1">
                            {recommendationState.recommendations?.map((rec, i) => <li key={i}>{rec}</li>)}
                        </ul>
                    </div>
                  </div>
                )}
                {!recommendationState && !isPending && (
                    <div className="flex items-center justify-center text-center h-full">
                        <p className="text-sm text-muted-foreground">Click the button to generate your personalized action plan.</p>
                    </div>
                )}
              </CardContent>
              <CardContent>
                <Button onClick={handleGetRecommendations} disabled={isPending} className="w-full">
                  {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Get Personalized Recommendations
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
