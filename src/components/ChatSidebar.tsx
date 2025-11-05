// This is a placeholder component. We can build it out in the next steps.
export default function ChatSidebar({ isOpen, onClose, onRoleChange }: { isOpen: boolean; onClose: () => void; onRoleChange: (role: string) => void; }) {
  if (!isOpen) {
    return null;
  }
  return (
    <div className="hidden lg:block w-64 bg-card border-r p-4 transition-all">
        <h2 className="text-lg font-semibold">Roles</h2>
        {/* Placeholder for role selection */}
    </div>
  );
}
