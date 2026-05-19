import SplashScreen from "@/components/splash-screen";
import ChatWidget from "@/components/ui/chat-widget";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
     <title>GlassCode </title>
    <meta name="description" content="Full-Stack Development · AI Integration · Creative Digital Services" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
    </head>
      <body>
        <SplashScreen />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
