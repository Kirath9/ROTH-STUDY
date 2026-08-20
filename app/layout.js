export const metadata = {
  title: "Roth Study",
  description: "AI tutor for O-Level and A-Level Physics and Mathematics",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
