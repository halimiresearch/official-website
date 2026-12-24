import { socialImage } from "@/components/social-image";
import { site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  return socialImage(site.home.headline);
}
