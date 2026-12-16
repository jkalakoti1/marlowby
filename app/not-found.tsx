import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Cloud } from "@/components/Cloud";
import { Mascot } from "@/components/art/Mascot";

export const metadata = { title: "Off the route map" };

export default function NotFound() {
  return (
    <section className="lost">
      <div className="lost-sky" aria-hidden="true">
        <Cloud variant="a" className="lost-cloud lost-cloud-1" />
        <Cloud variant="c" className="lost-cloud lost-cloud-2" />
        <Cloud variant="b" className="lost-cloud lost-cloud-3" />
      </div>
      <div className="container lost-inner">
        <Mascot mood="lost" className="lost-mascot" />
        <p className="lost-code">404</p>
        <h1 className="h2">
          This flight isn&apos;t on <em className="serif">our route map</em>.
        </h1>
        <p className="lead">The page may have moved, or never took off. Let&apos;s get you back on course.</p>
        <Link href="/" className="btn btn-dark btn-lg">
          <ArrowLeft size={18} aria-hidden="true" /> Back to home
        </Link>
      </div>
    </section>
  );
}
