import "./globals.css";

export const metadata = {
  title: "GitHub Repo Search",
  description: "Search for GitHub repositories",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
