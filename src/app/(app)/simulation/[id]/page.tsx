
'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Clock,
  X,
  ArrowRight,
  Lightbulb,
  Sparkles,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { scenarios, type Scenario } from '@/lib/data';
import { getFeedback, type FormState } from '../actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const FormSchema = z.object({
  response: z
    .string()
    .min(10, { message: 'Response must be at least 10 characters.' }),
});

type FormValues = z.infer<typeof FormSchema>;

export default function SimulationPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;

  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [userResponse, setUserResponse] = useState<string>('');
  const [aiFeedback, setAiFeedback] = useState<FormState | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { response: '' },
  });

  useEffect(() => {
    const currentScenario = scenarios.find(s => s.id === id);
    if (currentScenario) {
      setScenario(currentScenario);
    } else {
      router.push('/simulation');
    }
  }, [id, router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const onSubmit: SubmitHandler<FormValues> = data => {
    if (!scenario) return;

    setUserResponse(data.response);

    const formData = new FormData();
    formData.append('scenario', scenario.scenes[0].characterPrompt);
    formData.append('response', data.response);
    formData.append('culturalContext', scenario.culturalContext);

    startTransition(async () => {
      const result = await getFeedback(formData);
      setAiFeedback(result);
    });
  };

  const handleTryAnotherResponse = () => {
    setAiFeedback(null);
    setUserResponse('');
    form.reset();
  };

  const handleExitClick = () => {
    setShowExitConfirm(true);
  };

  const handleConfirmExit = () => {
    router.push('/simulation');
  };

  if (!scenario) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const currentScene = scenario.scenes[0];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 shadow-sm p-4 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h2 className="font-semibold text-lg">{scenario.title}</h2>
          <div className="ml-6 flex items-center gap-4">
            <span className="text-sm text-gray-900 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {formatTime(timeElapsed)}
            </span>
            <button
              onClick={handleExitClick}
              className="text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Exit simulation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Character & Scene */}
            <div className="border border-gray-200 rounded-2xl bg-gray-50 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gray-200 border-2 border-white shadow-md flex items-center justify-center text-3xl">
                  {scenario.character.emoji}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">
                    {scenario.character.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {scenario.character.role}
                  </p>
                  <p className="mt-4 text-gray-800">
                    {currentScene.characterPrompt}
                  </p>
                </div>
              </div>
            </div>

            {/* User Response & AI Feedback */}
            <Card>
              <CardHeader>
                <CardTitle>Your Response</CardTitle>
                <CardDescription>
                  How do you respond to {scenario.character.name}?
                </CardDescription>
              </CardHeader>
              <CardContent>
                {aiFeedback && !aiFeedback.isError ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <p className="font-semibold text-sm">Your response:</p>
                      <p className="text-gray-700 italic">"{userResponse}"</p>
                    </div>
                    <div className="border-primary/50 border-l-4 p-4 bg-primary/5">
                      <h3 className="font-bold flex items-center gap-2 text-primary">
                        <Sparkles className="h-5 w-5" />
                        AI Insight
                      </h3>
                      <p className="text-sm text-gray-800 mt-2">
                        {aiFeedback.feedback}
                      </p>
                      <h4 className="font-semibold mt-4 text-gray-900">
                        Suggestions:
                      </h4>
                      <p className="text-sm text-gray-800 mt-1">
                        {aiFeedback.suggestions}
                      </p>
                    </div>
                     <Button onClick={handleTryAnotherResponse} variant="outline">
                        Try a different response
                      </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-4"
                    >
                      <FormField
                        control={form.control}
                        name="response"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="sr-only">
                              Your Response
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                rows={5}
                                placeholder={`Type your response to ${scenario.character.name} here...`}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       {aiFeedback?.isError && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{aiFeedback.message}</AlertDescription>
                        </Alert>
                    )}
                      <Button type="submit" disabled={isPending}>
                        {isPending && (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Submit for Review
                      </Button>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center gap-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">Cultural Context</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {scenario.culturalContext}
                </p>
              </CardContent>
            </Card>

            {scenario.keyPhrases && scenario.keyPhrases.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Key Phrases</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {scenario.keyPhrases.map(phrase => (
                    <div key={phrase.phrase} className="text-sm">
                      <p className="font-semibold text-foreground">
                        {phrase.phrase}
                      </p>
                      <p className="text-muted-foreground italic">
                        {phrase.translation}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {showExitConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Exit Practice?
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to stop the practice? Your progress will not
              be saved.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 rounded-full bg-white border-2 border-gray-900 text-gray-900 px-6 py-3 hover:bg-gray-50 transition-colors font-medium"
              >
                Continue Practice
              </button>
              <button
                onClick={handleConfirmExit}
                className="flex-1 rounded-full bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors font-medium"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

    