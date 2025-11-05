
'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  Clock,
  X,
  Lightbulb,
  Sparkles,
  Loader2,
  AlertCircle,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { scenarios, type Scenario, type ResponseOption } from '@/lib/data';
import { getFeedback, type FormState } from '../actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function SimulationPage() {
  const router = useRouter();
  const params = useParams();
  
  // Component State
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [selectedOption, setSelectedOption] = useState<ResponseOption | null>(null);
  const [aiFeedback, setAiFeedback] = useState<FormState | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Load scenario data based on URL parameter
  useEffect(() => {
    const scenarioId = params.id as string;
    const currentScenario = scenarios.find(s => s.id === scenarioId);
    if (currentScenario) {
      setScenario(currentScenario);
    } else {
      router.push('/simulation');
    }
  }, [params.id, router]);

  // Timer for the simulation duration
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

  const handleNextScene = () => {
    if (!scenario) return;
    
    if (currentSceneIndex < scenario.scenes.length - 1) {
      setCurrentSceneIndex(prevIndex => prevIndex + 1);
      setAiFeedback(null);
      setSelectedOption(null);
    } else {
      // End of scenario, navigate to a results page or back to the list
      router.push('/simulation');
    }
  };

  const handleSubmit = () => {
    if (!scenario || !selectedOption) return;

    const currentScene = scenario.scenes[currentSceneIndex];

    const formData = new FormData();
    // Pass the scene description and character prompt together as the scenario context
    formData.append('scenario', `${currentScene.sceneDescription} Your counterpart says: "${currentScene.characterPrompt}"`);

    // Add the cultural note to the response to give the AI more context
    const responseWithContext = `${selectedOption.text} (Cultural Note: This response is ${selectedOption.culturalNote})`;
    formData.append('response', responseWithContext);
    formData.append('culturalContext', scenario.culturalContext);

    startTransition(async () => {
      const result = await getFeedback(formData);
      setAiFeedback(result);
    });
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

  const currentScene = scenario.scenes[currentSceneIndex];
  const isLastScene = currentSceneIndex === scenario.scenes.length - 1;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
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

      {/* Main Content */}
      <div className="flex-1 pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left/Main Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Character & Scene */}
            <div className="border border-gray-200 rounded-2xl bg-gray-50 p-6 shadow-sm">
              <div className="flex items-center gap-4">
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
                   {scenario.character.trait && (
                    <Badge variant="outline" className="mt-2 font-normal">{scenario.character.trait}</Badge>
                  )}
                </div>
              </div>
            </div>

            <div className='space-y-4'>
                <div className="flex items-start gap-2 text-sm text-gray-700 italic border rounded-xl p-4 bg-gray-50">
                    <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5 text-gray-500" />
                    <span>{currentScene.sceneDescription}</span>
                </div>
                <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xl flex-shrink-0">
                        {scenario.character.emoji}
                    </div>
                    <div className="border border-gray-200 rounded-2xl rounded-bl-none bg-gray-50 p-4 shadow-sm max-w-2xl">
                        <p className="text-base text-gray-900">{currentScene.characterPrompt}</p>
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
                  // AI Feedback View
                  <div className="space-y-6">
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <p className="font-semibold text-sm">Your chosen response:</p>
                      <p className="text-gray-700 italic">"{selectedOption?.text}"</p>
                    </div>

                    <div className="rounded-lg border border-primary/20 bg-primary/5">
                        <div className="p-4">
                            <h3 className="font-bold flex items-center gap-2 text-primary text-lg">
                                <Sparkles className="h-5 w-5" />
                                AI Insight
                            </h3>
                            <p className="text-sm text-gray-800 mt-2 leading-relaxed">
                                {aiFeedback.feedback}
                            </p>
                        </div>
                        
                        {aiFeedback.suggestions && aiFeedback.suggestions.length > 0 && (
                            <>
                                <Separator className='bg-primary/20'/>
                                <div className="p-4">
                                    <h4 className="font-semibold text-md text-gray-900">
                                        Suggestions for Improvement:
                                    </h4>
                                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-gray-800">
                                        {aiFeedback.suggestions.map((suggestion, index) => (
                                            <li key={index} className="leading-relaxed">{suggestion}</li>
                                        ))}
                                    </ul>
                                </div>
                            </>
                        )}
                    </div>
                     <Button onClick={handleNextScene}>
                        {isLastScene ? 'Finish Simulation' : 'Continue to Next Scene'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                  </div>
                ) : (
                  // Response Selection View
                  <div className="space-y-4">
                     <div className="space-y-3">
                      {currentScene.options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setSelectedOption(option)}
                          className={`w-full text-left border-2 rounded-xl p-4 transition-all ${
                            selectedOption?.id === option.id
                              ? "border-gray-900 bg-gray-50 ring-2 ring-gray-900 ring-offset-2"
                              : "border-gray-200 bg-white hover:border-gray-400"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-1 flex-shrink-0">
                                {selectedOption?.id === option.id ? <CheckCircle className="w-5 h-5 text-gray-900" /> : <div className="w-5 h-5 rounded-full border-2 border-gray-400" />}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-900">{option.text}</p>
                              <p className="text-xs text-gray-600 mt-1">
                                {option.culturalNote}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                      {aiFeedback?.isError && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{aiFeedback.message}</AlertDescription>
                        </Alert>
                    )}
                      <Button onClick={handleSubmit} disabled={isPending || !selectedOption}>
                        {isPending && (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Submit for Review
                      </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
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
             <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Progress</CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-sm text-muted-foreground">Scene {currentSceneIndex + 1} of {scenario.scenes.length}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                        <div className="bg-primary h-2.5 rounded-full" style={{ width: `${((currentSceneIndex + 1) / scenario.scenes.length) * 100}%` }}></div>
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Modal */}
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

    