import Navbar from '@/shared/components/Navbar';

// Workspace screens are app-like: no marketing footer, so they can fill the viewport.
export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="grow">{children}</div>
    </>
  );
}
