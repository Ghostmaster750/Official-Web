import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function Layout({ children }) { return <div className="night"><Header lighting /><main id="main">{children}</main><Footer lighting /></div>; }
