// Layout for authenticated app pages (report, matching, secure-line)
// These pages have their own sidebar navigation, so we skip the global Navbar/Footer.
// The root layout already provides <html> and <body>.

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
