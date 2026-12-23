import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function NotFound() { return <><Header /><main id="main" className="wrap page short"><h1>This page isn’t here</h1><p className="lead">It may have moved. Search the catalogue, or send us the part number.</p><div className="acts"><Link className="btn" href="/products">Open the catalogue</Link><Link className="btn ghost" href="/contact">Contact us</Link></div></main><Footer /></>; }
