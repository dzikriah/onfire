export type CreditPackage = {
  id: string;
  name: string;
  description: string;
  price: number;
  credits: number;
  features: string[];
  isPopular: boolean;
};

export const CREDIT_PACKAGES: CreditPackage[] = [
  {
    id: "pkg_starter",
    name: "Starter",
    description: "For individuals just getting started.",
    price: 10,
    credits: 50,
    features: [
      "50 Credits",
      "Access to all scenarios",
      "AI feedback",
      "Email support",
    ],
    isPopular: false,
  },
  {
    id: "pkg_professional",
    name: "Professional",
    description: "For professionals enhancing their skills.",
    price: 25,
    credits: 200,
    features: [
      "200 Credits",
      "Access to all scenarios",
      "Advanced AI feedback",
      "Priority email support",
    ],
    isPopular: true,
  },
  {
    id: "pkg_team",
    name: "Team",
    description: "For teams working across cultures.",
    price: 80,
    credits: 1000,
    features: [
      "1000 Credits",
      "Team dashboard",
      "Custom scenario creation",
      "Dedicated support",
    ],
    isPopular: false,
  },
    {
    id: "pkg_enterprise",
    name: "Enterprise",
    description: "For large organizations.",
    price: 0, // "Custom"
    credits: 0, // "Unlimited"
    features: [
      "Unlimited Credits",
      "Full platform access",
      "Dedicated account manager",
      "Custom integrations",
    ],
    isPopular: false,
  },
];

    