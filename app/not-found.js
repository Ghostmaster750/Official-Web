import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBox from "@/components/SearchBox";
import { categories } from "@/lib/brands";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return <><Header /><main id="main" className="wrap page short"><h1>This page isn’t here</h1><p className="lead">It may have moved. Search for a rating or a part, or start from a category.</p>
    <div className="lost"><SearchBox examples={["0.1 µF 275 V AC", "10 W wire-wound", "24 pin socket"]} /></div>
    <p className="tags">{categories.map((c) => <Link key={c.slug} href={`/products/${c.slug}`}>{c.name}</Link>)}<Link href="/contact">Contact us</Link></p></main><Footer /></>;
}
