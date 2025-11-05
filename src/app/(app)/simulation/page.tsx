"use client";

import { useState, useTransition, useEffect, useRef } from "react";
import Image from "next/image";
import { useFormState, useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Lightbulb, Loader2 } from "lucide-react";

import { scenarios } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getFeedback, type FormState } from "./actions";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Submit Response
    </Button>
  );
}

export default function SimulationPage() {
  const [currentScenario, setCurrentScenario] = useState(scenarios[0]);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const initialState: FormState = { message: "", isError: false };
  const [state, dispatch] = useFormState(getFeedback, initialState);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (state.feedback || state.isError) {
        feedbackRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state]);

  const handleScenarioChange = (scenarioId: string) => {
    const newScenario = scenarios.find(s => s.id === scenarioId);
    if (newScenario) {
      setCurrentScenario(newScenario);
      // Reset form state when scenario changes
      // This is a bit of a hack to reset the form state
      dispatch({ message: "", isError: false });
    }
  };

  const image = PlaceHolderImages.find(img => img.id === currentScenario.image);

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader title="Cultural Simulation" />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-4xl space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-2xl">{currentScenario.title}</CardTitle>
                    <CardDescription className="mt-2">Select a scenario to begin the simulation.</CardDescription>
                </div>
                <div className="flex gap-2">
                    {scenarios.map(s => (
                        <Button key={s.id} variant={currentScenario.id === s.id ? 'default' : 'outline'} size="sm" onClick={() => handleScenarioChange(s.id)}>
                            {s.title.split(' ')[2]}
                        </Button>
                    ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {image && (
                <div className="relative mb-4 h-64 w-full overflow-hidden rounded-lg">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <p className="text-muted-foreground">{currentScenario.description}</p>
              <p className="mt-4 font-semibold">{currentScenario.question}</p>
            </CardContent>
          </Card>
          
          <form
            action={(formData) => {
              startTransition(() => dispatch(formData));
            }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Your Response</CardTitle>
                <CardDescription>
                  Describe how you would respond in this situation. Be as detailed as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <input type="hidden" name="scenario" value={currentScenario.description} />
                <input type="hidden" name="culturalContext" value={currentScenario.culturalContext} />
                <div className="grid w-full gap-2">
                  <Label htmlFor="response" className="sr-only">Your Response</Label>
                  <Textarea
                    id="response"
                    name="response"
                    placeholder="Type your response here..."
                    rows={5}
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </Card>
          </form>

          <div ref={feedbackRef}>
            {isPending && (
                <div className="flex items-center justify-center rounded-lg border bg-card p-8">
                    <Loader2 className="mr-4 h-8 w-8 animate-spin text-primary" />
                    <p className="text-lg text-muted-foreground">Analyzing your response...</p>
                </div>
            )}
            {state.isError && !isPending && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
            {state.feedback && !isPending && (
              <Card className="bg-secondary">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <CheckCircle2 />
                    AI Feedback Received
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Feedback on your response:</h3>
                    <p className="text-muted-foreground leading-relaxed">{state.feedback}</p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                        <Lightbulb className="text-accent"/>
                        Suggestions for Improvement:
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{state.suggestions}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
