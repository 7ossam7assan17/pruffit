import { redirect } from "next/navigation";

// One plan now. The old weekly page is gone; anything that still points here
// lands on the plan that replaced it.
export default function PlanPage() {
  redirect("/mein-plan");
}
