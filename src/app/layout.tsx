import Chatbot from "@/components/chatbot";
import SplashScreen from "@/components/splash-screen";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <title>GlassCode — Japesh Jhatta & Chetna Sharma</title>
        <meta name="description" content="Full-Stack Development · AI Integration · Creative Digital Services" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <body suppressHydrationWarning>
        <SplashScreen />
        <Chatbot />
        {children}
      </body>
    </html>
  );
}
