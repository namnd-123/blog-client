export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="bg-background text-foreground min-h-screen px-4">
      {children}
    </main>
  );
}
