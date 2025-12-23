import { getPriceIdForActiveUser } from "@/lib/user"
import { plans } from "@/utils/constants"
import { currentUser } from "@clerk/nextjs/server"
import { Badge } from "@/components/ui/badge" // shadcn/ui badge

export default async function PlanBadge() {
  const user = await currentUser()
  if (!user?.id) return null

  const email = user?.emailAddresses?.[0]?.emailAddress
  let priceId: string | null = null

  if (email) {
    priceId = await getPriceIdForActiveUser(email)
  }

  let planName = "Buy a Plan"
  const plan = plans.find((plan) => plan.priceId === priceId)

  if (plan) {
    planName = plan.title
  }

  return (
    <div className="flex justify-center">
      <Badge
        className={`px-4 py-2 text-sm font-semibold rounded-full shadow-sm transition-all
          ${planName === "Buy a Plan" 
            ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:scale-105"
            : "bg-gradient-to-r from-emerald-500 to-green-600 text-white hover:scale-105"
          }`}
      >
        {planName}
      </Badge>
    </div>
  )
}
