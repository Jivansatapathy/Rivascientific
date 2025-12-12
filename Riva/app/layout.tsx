// app/layout.tsx
import "../styles/globals.css";
import Header from "@/components/layout/Header/header";
import Footer from "@/components/layout/Footer/footer";

export const metadata = {
  title: "Riva Scientific",
  description: "Leading recruitment and life science solutions provider specializing in permanent placement, contract staffing, executive search, and comprehensive life science services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css"
        />
      </head>
      <body style={{ backgroundColor: '#ffffff' }}>
        <Header />
        <main style={{ backgroundColor: '#ffffff' }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

if (process.env.NODE_ENV === "development") {
  console.log("✅ Rendering via APP ROUTER");
}
