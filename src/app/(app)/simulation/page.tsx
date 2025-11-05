"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { CheckCircle2, XCircle } from "lucide-react";

import { scenarios, type Scenario, type ScenarioOption } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export default function SimulationPage() {
  const [currentScenario, setCurrentScenario] = useState<Scenario>(scenarios[0]);
  const [selectedOption, setSelectedOption] = useState<ScenarioOption | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      feedbackRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [submitted]);

  const handleScenarioChange = (scenarioId: string) => {
    const newScenario = scenarios.find(s => s.id === scenarioId);
    if (newScenario) {
      setCurrentScenario(newScenario);
      setSelectedOption(null);
      setSubmitted(false);
    }
  };

  const handleOptionChange = (value: string) => {
    if (submitted) return;
    const option = currentScenario.options.find(o => o.text === value);
    setSelectedOption(option || null);
  }

  const handleSubmit = () => {
    if (selectedOption) {
      setSubmitted(true);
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

          <Card>
            <CardHeader>
              <CardTitle>Your Response</CardTitle>
              <CardDescription>
                Choose the best response for this situation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={selectedOption?.text}
                onValueChange={handleOptionChange}
                className="grid gap-4"
                disabled={submitted}
              >
                {currentScenario.options.map((option, index) => {
                  const isSelected = selectedOption?.text === option.text;
                  const isCorrect = option.isCorrect;
                  return (
                    <Label
                      key={index}
                      className={cn(
                        "flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-all",
                        submitted && isCorrect && "border-green-500 bg-green-500/10",
                        submitted && !isCorrect && isSelected && "border-red-500 bg-red-500/10",
                        !submitted && "hover:bg-accent hover:text-accent-foreground",
                        submitted ? "cursor-not-allowed" : ""
                      )}
                    >
                      <RadioGroupItem value={option.text} id={`option-${index}`} className="shrink-0" />
                      <span className="flex-1 text-sm">{option.text}</span>
                      {submitted && isSelected && (isCorrect ? <CheckCircle2 className="text-green-500" /> : <XCircle className="text-red-500" />) }
                    </Label>
                  )
                })}
              </RadioGroup>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSubmit} disabled={!selectedOption || submitted}>
                Submit Response
              </Button>
            </CardFooter>
          </Card>

          <div ref={feedbackRef}>
            {submitted && selectedOption && (
              <Card className={cn(
                  "bg-secondary",
                  selectedOption.isCorrect ? "border-green-500" : "border-red-500"
              )}>
                <CardHeader>
                  <CardTitle className={cn(
                      "flex items-center gap-2",
                      selectedOption.isCorrect ? "text-green-600" : "text-red-600"
                  )}>
                    {selectedOption.isCorrect ? <CheckCircle2 /> : <XCircle />}
                    {selectedOption.isCorrect ? "Correct!" : "Incorrect"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Feedback:</h3>
                    <p className="text-muted-foreground leading-relaxed">{selectedOption.feedback}</p>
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
