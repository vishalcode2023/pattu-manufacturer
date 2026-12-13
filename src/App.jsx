import MainRouter from "./Router/MainRouter";
import SocialPopup from "./components/SocialPopup";
import Seo from "./components/Seo";
import { Analytics } from "@vercel/analytics/react";

export default function App({ prerenderBlogPost }) {
  return (
    <div className="min-h-screen bg-ivory">
      <Seo />
      <MainRouter prerenderBlogPost={prerenderBlogPost} />
      <SocialPopup />
      <Analytics />
    </div>
  );
}
