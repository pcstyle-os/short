import Link from "next/link";
import { Desk } from "@/components/Desk";

const title = "link not found";
const description = "this short link does not exist or has been removed.";
export const metadata = {
  title: `${title} · s.pcstyle.dev`, description,
  robots: { index: false, follow: false },
  openGraph: { title, description, siteName: "s.pcstyle.dev" },
  twitter: { card: "summary", title, description },
};

export default function NotFound() {
  return (
    <Desk title="404" meta="link not found">
      <p className="lede" data-dither-text>link not found.</p>
      <p className="hint">{description}</p>
      <p className="foot"><Link href="/">create a new link</Link></p>
    </Desk>
  );
}
