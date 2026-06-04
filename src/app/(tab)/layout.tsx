export default function TabPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col mx-auto w-3/4 h-full">
      <div className="h-16" />

      {children}
    </div>
  );
}
