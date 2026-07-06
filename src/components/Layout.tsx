import { ReactNode, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
  navVariant?: "light" | "dark";
  title?: string;
  description?: string;
  keywords?: string;
}

const Layout = ({
  children,
  navVariant = "dark",
  title,
  description,
  keywords,
}: LayoutProps) => {
  useEffect(() => {
    // Dynamically update document title
    const baseTitle = "Beyond Impact — Investing in Future of Food, Materials & Climate";
    document.title = title ? `${title} | Beyond Impact` : baseTitle;

    // Dynamically update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      description ||
        "Beyond Impact is a pioneer impact venture capital platform investing in the future of food, next-gen biomaterials, and climate biosolutions. We back alternative protein investments, food-tech funds, and biodiversity impact companies globally."
    );

    // Dynamically update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement("meta");
      metaKeywords.setAttribute("name", "keywords");
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      "content",
      keywords ||
        "food-tech fund, food fund, alternative protein investments, biodiversity impact fund, climate, bioeconomy, biosolutions, vegan venture capital, Claire Smith, Sagar Tandon, Tarja Zudemberg, Anthony Stam, Hanna Y Gabay, Jody Rasch, sustainable investing, climate tech, biotechnology, food technology"
    );
  }, [title, description, keywords]);

  return (
    <div className="min-h-screen bg-clay text-navy">
      <Navbar variant={navVariant} />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
