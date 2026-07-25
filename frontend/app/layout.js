import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata = {
  title: "Annapurna Eatery — Food Delivery Chatbot",
  description:
    "Order delicious food and track your delivery with our AI-powered chatbot built with Dialogflow, FastAPI, React and Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Navbar */}
        <nav className="navbar">
          <div className="container">
            <span className="navbar-brand">🍛 Annapurna Eatery</span>
            <span className="navbar-tag">Next.js + React</span>
          </div>
        </nav>

        {/* Page content */}
        {children}

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            Built with React.js &amp; Next.js &bull; Powered by Dialogflow &amp; FastAPI
          </div>
        </footer>

        {/* Dialogflow Messenger Chatbot Widget */}
        <df-messenger
          project-id="annapurna-chatbot-jyap"
          agent-id="annapurna-chatbot-jyap"
          language-code="en"
          max-query-length="-1"
        >
          <df-messenger-chat-bubble chat-title="Annapurna Chatbot" />
        </df-messenger>
        <Script
          src="https://www.gstatic.com/dialogflow-console/fast/df-messenger/prod/v1/df-messenger.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
