import { getMetadata } from "@/components/common/metadata";
import { Team } from "@/components/sections/Company";

export const metadata = getMetadata("/team");

export default function Page() {
  return <Team />;
}
