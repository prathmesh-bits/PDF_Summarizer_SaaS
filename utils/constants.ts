import { ShoppingCart, Gem } from "lucide-react";
import { isDev } from "./helpers";

export type Plan = {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  features: string[];
  paymentLink: string;
  priceId: string;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    id: "basic",
    title: "Basic",
    description: "Perfect for individual use and light summarizing.",
    price: "$9/mo",
    icon: ShoppingCart, // ✅ store component, not JSX
    features: [
      "✓ Summarize up to 50 PDFs/month",
      "✓ Standard AI processing",
      "✓ Download summaries",
      "✓ Email support",
    ],
    paymentLink:
isDev        ? "https://buy.stripe.com/test_6oU5kDccFa3z8Fi5ja3oA00"
        : "",
    priceId: isDev ?"price_1RxAYPFy7Jay51nBXOt8FmNL" : "",
  },
  {
    id: "pro",
    title: "Pro",
    description:
      "For professionals who need advanced features and unlimited access.",
    price: "$19/mo",
    icon: Gem, // ✅ same here
    features: [
      "✓ Unlimited PDFs",
      "✓ Advanced AI summarization",
      "✓ Export options",
      "✓ Priority support",
    ],
    paymentLink:
isDev
        ? "https://buy.stripe.com/test_28EfZhb8B6Rn4p2eTK3oA01"
        : "",
    priceId: isDev?"price_1RxAavFy7Jay51nBw3IGmONU":"",
    highlighted: true,
  },
];
