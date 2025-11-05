"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { type CreditPackage } from "@/lib/products"

interface PricingCardProps {
  package: CreditPackage;
  ctaText?: string;
}

export default function PricingCard({ package: pkg, ctaText = "Purchase" }: PricingCardProps) {
  return (
    <div
      className={`rounded-2xl p-6 flex flex-col border-2 ${
        pkg.isPopular
          ? "bg-gray-900 text-white border-gray-900"
          : "bg-white text-gray-900 border-gray-200"
      }`}
    >
      {pkg.isPopular && (
        <div className="text-center mb-4">
          <span className="bg-white text-gray-900 text-xs font-bold uppercase px-3 py-1 rounded-full">
            Most Popular
          </span>
        </div>
      )}
      <h3 className="text-2xl font-bold text-center">{pkg.name}</h3>
      <p className={`text-center text-sm mb-6 ${pkg.isPopular ? "text-gray-300" : "text-gray-600"}`}>
        {pkg.description}
      </p>

      <div className="text-center my-4">
        <span className="text-5xl font-extrabold">${pkg.price}</span>
        <span className={`text-lg ml-1 ${pkg.isPopular ? "text-gray-400" : "text-gray-500"}`}>
          / {pkg.credits} credits
        </span>
      </div>

      <ul className="space-y-3 my-8 flex-grow">
        {pkg.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
            <span className={`text-sm ${pkg.isPopular ? "text-gray-300" : "text-gray-600"}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <Button
        className={`w-full mt-4 rounded-full font-semibold py-6 ${
          pkg.isPopular
            ? "bg-white text-gray-900 hover:bg-gray-200"
            : "bg-black text-white hover:bg-gray-800"
        }`}
      >
        {ctaText}
      </Button>
    </div>
  )
}

    