export type Billing = "monthly" | "yearly";

export const proPricing: Record<
  Billing,
  { price: number; suffix: string; sub: string; billedLabel: string }
> = {
  monthly: {
    price: 59,
    suffix: "/mo",
    sub: "Billed monthly. Cancel anytime.",
    billedLabel: "We will bill you ₹59.00 monthly, unless you cancel.",
  },
  yearly: {
    price: 259,
    suffix: "/year",
    sub: "Billed once a year. Save 63% vs. monthly.",
    billedLabel: "We will bill you ₹259.00 yearly, unless you cancel.",
  },
};
