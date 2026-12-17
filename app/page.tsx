import { getMetadata } from "@/components/common/metadata";
import Home from "@/components/sections/Home";

export const metadata = getMetadata("/");

export default function Page() {
  return <Home />;
}
