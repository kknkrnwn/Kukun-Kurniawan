import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kukun Kurniawan | Data Analyst & Data Science Enthusiast",
  description: "Portfolio of Kukun Kurniawan, an Informatics Engineering student specializing in Data Analytics, Data Science, Machine Learning, and Web Development. Transform raw data into actionable insights.",
  keywords: [
    "Kukun Kurniawan",
    "Data Analyst",
    "Data Science Enthusiast",
    "Machine Learning",
    "Portfolio",
    "Diskominfo Kabupaten Cirebon",
    "Cirebon",
    "Dashboard Development",
    "Tableau",
    "Power BI",
    "Python",
    "SQL"
  ],
  authors: [{ name: "Kukun Kurniawan" }],
  creator: "Kukun Kurniawan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kknrkrnwn.github.io",
    title: "Kukun Kurniawan | Data Analyst & Data Science Enthusiast",
    description: "Informatics Engineering student and Data Analyst. Specialized in dashboard development, machine learning, and transforming complex datasets.",
    siteName: "Kukun Kurniawan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kukun Kurniawan | Data Analyst & Data Science Enthusiast",
    description: "Informatics Engineering student and Data Analyst. Specialized in dashboard development, machine learning, and transforming complex datasets.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-cyber-bg text-text-primary font-sans min-h-screen relative antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Futuristic scanline terminal overlay */}
        <div className="scanlines" />
        
        {/* Main Content */}
        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
