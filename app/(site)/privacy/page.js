import { site, meta } from "@/lib/site";
export const metadata = meta({ title: "Privacy", description: "What SJ IMPEX LLP receives when you send an enquiry, how it is used, and what this website keeps in your browser.", path: "/privacy" });
export default function Page() {
  return (
    <div className="wrap page prose"><h1>Privacy</h1>
      <h2>What we collect</h2><p>When you send an enquiry, we receive the details you enter and any files you attach. We use them to reply, quote and supply your order.</p>
      <h2>How enquiries reach us</h2><p>The enquiry form opens your own email app or WhatsApp with your enquiry typed in, and nothing is sent until you press send there. A long list is copied to your clipboard, so you can paste it into the message. This website doesn’t store what you type. If you use WhatsApp, its own terms apply.</p>
      <h2>Your enquiry list</h2><p>Products you add are saved in your browser so the list is there when you return. We only see the list if you send it. You can clear it by removing the items or clearing your browser data.</p>
      <h2>Tracking</h2><p>This site has no advertising or analytics cookies.</p>
      <h2>Questions</h2><p>To see, correct or delete what we hold about you, write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p></div>
  );
}
