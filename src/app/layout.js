
import "./globals.css";

export const metadata = {
  title: "PoolManager | Swimming Pool Management",
  description:
    "Manage swimming pool members, memberships, attendance and payments in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
