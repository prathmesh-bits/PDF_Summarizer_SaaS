import { ShoppingCart } from "lucide-react";
import { plans, Plan } from "@/utils/constants";

function PricingCard({
  title,
  description,
  price,
  icon: Icon,
  features,
  highlighted,
  paymentLink,
}: Plan) {
  return (
    <div
      className={`p-6 bg-white/70 backdrop-blur rounded-xl text-center shadow-sm space-y-4 border ${
        highlighted ? "border-blue-500" : "border-gray-200"
      }`}
    >
      <div className={`rounded-full p-4 inline-block ${highlighted ? "bg-blue-100/60" : "bg-teal-100/50"}`}>
        <Icon
          size={48}
          strokeWidth={1.5}
          className={highlighted ? "text-blue-600" : "text-teal-600"}
        />
      </div>
      <h4 className="font-semibold text-xl text-slate-900">{title}</h4>
      <p className="text-slate-600 text-sm">{description}</p>
      <div className="text-3xl font-bold text-slate-900">{price}</div>
      <ul className="text-sm text-slate-600 space-y-2 mt-4">
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      {paymentLink ? (
        <a
          href={paymentLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 inline-flex items-center gap-2 px-4 py-2 text-white rounded-md transition ${
            highlighted
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-teal-500 hover:bg-teal-600"
          }`}
        >
          <ShoppingCart size={16} />
          Buy Now
        </a>
      ) : (
        <button
          disabled
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-gray-400 text-white rounded-md cursor-not-allowed"
        >
          <ShoppingCart size={16} />
          Coming Soon
        </button>
      )}
    </div>
  );
}

export default function PricingSection() {
  return (
    <section className="relative overflow-hidden bg-g py-20">
      {/* Background Gradient Blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-30"
      >
        <div
          style={{
            clipPath:
              "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] 
          -translate-x-1/2 rotate-[30deg] 
          bg-gradient-to-br from-blue-500 via-teal-400 to-yellow-300 
          opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
        />
      </div>

      {/* Heading */}
      <div className="text-center mb-16 px-4">
        <h2 className="font-bold text-xl uppercase mb-4 text-blue-600">
          Pricing
        </h2>
        <h3 className="font-bold text-3xl max-w-2xl mx-auto text-slate-900">
          Choose the plan that fits your needs
        </h3>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
        {plans.map((plan) => (
          <PricingCard key={plan.id} {...plan} />
        ))}
      </div>
    </section>
  );
}
