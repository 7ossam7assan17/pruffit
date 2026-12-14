import { redirect } from "next/navigation";

// The planning page is the official Teil 1, so it lives at /sprechen/planen.
// The old address stays alive as a redirect so existing links keep working.
export default function SprechenTeil2Redirect() {
  redirect("/sprechen/planen");
}
