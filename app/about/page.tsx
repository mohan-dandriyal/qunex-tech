import { getMetadata } from "@/components/common/metadata";
import About from "@/components/sections/About";

export const metadata = getMetadata("/about");

export default function Page() {
  return <About />;
}
