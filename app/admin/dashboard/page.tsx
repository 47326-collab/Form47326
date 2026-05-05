import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";
import { StatsCard } from "@/components/admin/StatsCard";
import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";

export default async function DashboardPage() {
  await connectToDatabase();
  const allRegs = await Registration.find().lean();
  
  const total = allRegs.length;
  const admissionCount = allRegs.filter((r: any) => r.interest_admission).length;
  const sourcingCount = allRegs.filter((r: any) => r.interest_sourcing).length;
  
  const professionCounts: Record<string, number> = {};
  const educationCounts: Record<string, number> = {};
  
  allRegs.forEach((r: any) => {
     const prof = r.profession || 'Other';
     const edu = r.education || 'Other';
     professionCounts[prof] = (professionCounts[prof] || 0) + 1;
     educationCounts[edu] = (educationCounts[edu] || 0) + 1;
  });
  
  const uniqueProfessions = Object.keys(professionCounts).length;

  const topProfessions = Object.entries(professionCounts).sort((a, b) => b[1] - a[1]).slice(0, 2);
  const topEducations = Object.entries(educationCounts).sort((a, b) => b[1] - a[1]).slice(0, 2);

  const getPercentage = (count: number) => total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <div className="min-h-screen flex bg-[#f9fafb] text-black">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          <h1 className="text-2xl font-bold mb-1 tracking-tight text-black">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mb-8">Welcome back. Here's what's happening today.</p>
          
          <div className="grid grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="TOTAL SUBMISSIONS"
              value={total}
              subtitle="All time registrations"
            />
            <StatsCard
              title="ADMISSION INTEREST"
              value={admissionCount}
              subtitle={total > 0 ? `${Math.round((admissionCount/total)*100)}% of total` : ""}
            />
            <StatsCard
              title="SOURCING INTEREST"
              value={sourcingCount}
              subtitle={total > 0 ? `${Math.round((sourcingCount/total)*100)}% of total` : ""}
            />
            <StatsCard
              title="UNIQUE PROFESSIONS"
              value={uniqueProfessions}
              subtitle="Distinct roles recorded"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
