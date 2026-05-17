export default function SwipeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mx-4 swipe-ambient px-4 py-2 md:-mx-6 md:rounded-2xl md:px-6 md:py-4">
      {children}
    </div>
  );
}
