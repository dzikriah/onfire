'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  MessageSquare,
  BookUser,
  PlusCircle,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const assistants = [
  {
    title: 'Role-Play Cultural Practice',
    description:
      'Practice cultural scenarios through interactive role-playing with AI characters from different backgrounds.',
    icon: <BookUser className="size-6 text-primary" />,
    buttonText: 'Start Practice',
    href: '/simulation',
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
  },
  {
    title: 'Expat AI Consultant',
    description:
      'Get instant help with expat-life challenges, visa questions, and local adaptation advice.',
    icon: <MessageSquare className="size-6 text-primary" />,
    buttonText: 'Start Chat',
    href: '/chat',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
  },
   {
    title: 'Create a Custom Scenario',
    description:
      'Design your own cultural challenges to practice or share with your team.',
    icon: <PlusCircle className="size-6 text-primary" />,
    buttonText: 'Create Scenario',
    href: '/create',
    image:
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&q=80',
  },
  {
    title: 'Explore Culture Guides',
    description:
      'Browse our database of cultural tips and etiquette for various countries.',
    icon: <Globe className="size-6 text-primary" />,
    buttonText: 'View Guides',
    href: '/guides',
    image:
      'https://images.unsplash.com/photo-1528642474498-1af0c17fd8c3?w=800&q=80',
  },
];

const recentActivity = [
  {
    icon: <BookUser className="size-5 text-muted-foreground" />,
    text: 'Completed Japanese Business Meeting scenario',
    time: '2 hours ago',
    subtext: 'Role-Play Practice',
  },
  {
    icon: <MessageCircle className="size-5 text-muted-foreground" />,
    text: 'Asked about visa renewal process',
    time: '5 hours ago',
    subtext: 'Expat AI Chat',
  },
];

export default function DashboardPage() {
  return (
     <div className="flex flex-1 flex-col p-4 md:p-6">
        <div className="mx-auto max-w-6xl w-full space-y-8">
          <div>
             <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
            <p className="mb-6 text-lg text-muted-foreground">
              What would you like to do today?
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {assistants.map(assistant => (
                <Card
                  key={assistant.title}
                  className="group overflow-hidden transition-shadow hover:shadow-lg"
                >
                  <CardContent className="p-0">
                    <div className="relative h-48 w-full">
                      <Image
                        src={assistant.image}
                        alt={assistant.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3">
                         {assistant.icon}
                        <h3 className="text-xl font-bold">{assistant.title}</h3>
                      </div>
                      <p className="mt-2 text-muted-foreground">
                        {assistant.description}
                      </p>
                      <Button asChild className="mt-6 w-full">
                        <Link href={assistant.href}>{assistant.buttonText}</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">Recent Activity</h3>
              <Button variant="link" asChild>
                <Link href="#">View All</Link>
              </Button>
            </div>
            <Card>
              <CardContent className="space-y-6 p-6">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="mt-1">{activity.icon}</div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.text}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <p>{activity.time}</p>
                        <span>&bull;</span>
                        <p>{activity.subtext}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
  );
}
