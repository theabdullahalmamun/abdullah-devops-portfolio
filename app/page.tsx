import PortfolioClient from "./portfolio-client";
import { defaultContent } from "@/lib/content";

export default function Home() {
  return <PortfolioClient initialContent={defaultContent} />;
}
