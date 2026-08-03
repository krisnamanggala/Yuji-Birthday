import { redirect } from "next/navigation";
import { guests } from "@/data/event";

/**
 * There is no public home page — every guest gets their own link.
 * Visiting the root just opens the first invitation.
 */
export default function Home() {
  redirect(`/invite/${guests[0].code}`);
}
