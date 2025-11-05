'use client';

import { useState, useTransition } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import {
  getScenarioFeedback,
  type AIResponseState,
} from '@/app/(app)/create/actions';
import {
  AnalyzeScenarioInputSchema,
  type AnalyzeScenarioInput,
} from '@/ai/flows/ai-cultural-consultant-scenario-analysis';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

export default function CreateScenarioPage() {
  const [isPending, startTransition] = useTransition();
  const [aiResponse, setAiResponse] = useState<AIResponseState | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<AnalyzeScenarioInput>({
    resolver: zodResolver(AnalyzeScenarioInputSchema),
    defaultValues: {
      title: '',
      description: '',
      question: '',
      culturalContext: '',
    },
  });

  const onSubmit: SubmitHandler<AnalyzeScenarioInput> = data => {
    startTransition(async () => {
      const result = await getScenarioFeedback(data);
      setAiResponse(result);
      if (!result.isError) {
        setIsDialogOpen(true);
      }
    });
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setAiResponse(null);
    form.reset();
  };

  return (
    <>
      <div className="flex flex-1 flex-col">
        <PageHeader 
          title="Create a Custom Scenario"
          subtitle="Design your own cultural challenges to practice or share with your team."
        />
        <div className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-4xl">
            <Card>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <CardHeader>
                    <CardTitle>Scenario Designer</CardTitle>
                    <CardDescription>
                      Craft your own cultural challenge to practice or share
                      with others. Provide the details for your custom scenario
                      below.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Scenario Title</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Dinner Invitation in France"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Scenario Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe the situation and the characters involved."
                              rows={4}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="question"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Core Question</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="What is the key question or decision the user must make?"
                              rows={2}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="culturalContext"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cultural Context</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Explain the relevant cultural nuances and potential pitfalls."
                              rows={3}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     {aiResponse?.isError && !isPending && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{aiResponse.message}</AlertDescription>
                        </Alert>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button type="submit" disabled={isPending}>
                      {isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      Get AI Feedback
                    </Button>
                  </CardFooter>
                </form>
              </Form>
            </Card>
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              AI Scenario Analysis
            </DialogTitle>
          </DialogHeader>
          {aiResponse?.data && (
            <div className="space-y-4 py-4">
              <div>
                <h3 className="font-semibold text-lg">Feedback</h3>
                <p className="text-sm text-muted-foreground">
                  {aiResponse.data.feedback}
                </p>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg">Suggestions</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {aiResponse.data.suggestions?.map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
