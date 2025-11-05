
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Award, Repeat, Home } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function ResultsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const correct = parseInt(searchParams.get('correct') || '0', 10);
  const total = parseInt(searchParams.get('total') || '0', 10);

  const score = total > 0 ? Math.round((correct / total) * 100) : 0;
  const scoreColor = score >= 80 ? 'text-green-500' : score >= 50 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-lg shadow-xl">
        <CardHeader className="items-center text-center">
          <Award className="mb-4 h-16 w-16 text-primary" />
          <CardTitle className="text-3xl font-bold">Scenario Complete!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <p className="text-muted-foreground">You have completed the simulation. Here are your results.</p>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Your Score</h3>
            <p className={`text-6xl font-bold ${scoreColor}`}>{score}%</p>
            <Progress value={score} className="h-3" />
            <p className="text-lg text-muted-foreground">
              You answered <span className="font-bold text-foreground">{correct}</span> out of{' '}
              <span className="font-bold text-foreground">{total}</span> questions correctly.
            </p>
          </div>
          <div className="flex justify-center gap-4 pt-4">
            <Button variant="outline" onClick={() => router.push(`/simulation/${params.id}`)}>
              <Repeat className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button onClick={() => router.push('/simulation')}>
              <Home className="mr-2 h-4 w-4" />
              More Scenarios
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

    