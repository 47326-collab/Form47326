import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";
import { SubmissionsClient } from "@/components/admin/SubmissionsClient";

export default function SubmissionsPage() {
  return (
    <div className="min-h-screen flex bg-[#f9fafb] text-black">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          <SubmissionsClient />
        </main>
      </div>
    </div>
  );
}
