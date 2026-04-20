import AppWrapper from "./AppWrapper";
import "./globals.css";
import Providers from "./providers";
import Redux from "./redux";

export const metadata = {
  title: "Online Shop - Buy Products at Best Prices",
  description:
    "Shop a wide range of products including fashion, electronics, and more. Enjoy secure checkout and fast delivery.",
  keywords: [
    "online shopping",
    "buy products online",
    "ecommerce store",
    "best deals",
  ],
  openGraph: {
    title: "Shop & eCommerce React Template",
    description:
      "Buy Shop & eCommerce Next.Js Template by Hasibul Islam.Shop & eCommerce React Template - a responsive React template.built with the Next.Js 13 App Directory",
    keywords: ["Shop", "Ecommerce", "React", "Template", "Next.js"],
    siteName: "Shop Template",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Redux>
          <Providers>
            <AppWrapper>{children}</AppWrapper>
          </Providers>
        </Redux>
      </body>
    </html>
  );
}
