import Link from 'next/link';
import {
  ArrowRight,
  BotMessageSquare,
  Globe,
  LayoutGrid,
  PlusCircle,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';

const features = [
  {
    icon: <BotMessageSquare className="h-8 w-8 text-primary" />,
    title: 'Cultural Role-Play Simulation',
    description: 'Simulate workplace scenarios involving different cultures and potential misunderstandings.',
  },
  {
    icon: <Globe className="h-8 w-8 text-primary" />,
    title: 'Global Information Access',
    description: 'Access a database of cultural information and etiquette guidelines for various countries.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Progress Tracking',
    description: 'Track your improvement in cultural intelligence over time with detailed analytics.',
  },
  {
    icon: <PlusCircle className="h-8 w-8 text-primary" />,
    title: 'Customizable Scenarios',
    description: 'Create and share custom scenarios with specific cultural challenges to practice on.',
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Logo className="h-6 w-6 text-primary" />
            <span className="text-lg">CultureQuest</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-16 md:py-24 lg:py-32">
          <div className="container text-center">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Navigate the Global Workplace
            </h1>
            <p className="mx-auto mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl">
              WorkAbroadly is your personal AI-powered platform for mastering cross-cultural communication and boosting your Cultural Intelligence.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/simulation">
                  Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="bg-secondary py-16 md:py-24 lg:py-32">
          <div className="container">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Unlock Your Cultural Potential
              </h2>
              <p className="mt-4 text-muted-foreground">
                Powerful tools to help you understand, adapt, and thrive in any cultural context.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="flex flex-col">
                  <CardHeader>
                    {feature.icon}
                  </CardHeader>
                  <CardContent>
                    <h3 className="mb-2 font-bold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container flex items-center justify-between text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CultureQuest. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <Logo className="h-5 w-5 text-muted-foreground" />
            <span>CultureQuest</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
