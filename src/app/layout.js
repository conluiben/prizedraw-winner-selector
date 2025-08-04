import "./globals.css";

export const metadata = {
  title: "Prize Draw Selector",
  description: "A randomized prize draw winner selector",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
