export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page flex flex-1 flex-col">{children}</div>;
}
