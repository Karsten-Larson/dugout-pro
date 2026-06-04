export default function TabPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col mx-auto w-11/12 lg:w-5/6 2xl:w-2/3 xl:w-3/4 h-full">
      <div className="h-8 md:h-16" />

      {children}
    </div>
  );
}
