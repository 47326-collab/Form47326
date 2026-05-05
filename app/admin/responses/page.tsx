import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";
import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";

export default async function ResponsesPage() {
  await connectToDatabase();
  const allRegs = await Registration.find().sort({ createdAt: -1 }).lean();

  return (
    <div className="min-h-screen flex bg-[#f9fafb] text-black">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-[1400px] mx-auto">
            <h1 className="text-2xl font-bold mb-1 tracking-tight text-black">All Submission Data</h1>
            <p className="text-sm text-gray-500 mb-8">A comprehensive view of all collected data from users.</p>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">FULL NAME</th>
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">EMAIL</th>
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">EDUCATION</th>
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">PROFESSION</th>
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">PURPOSE</th>
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">INTEREST</th>
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">HAS FILE</th>
                    <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">SUBMITTED AT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allRegs.length === 0 ? (
                    <tr><td colSpan={8} className="px-6 py-8 text-center text-gray-500 font-medium">No submission data found</td></tr>
                  ) : (
                    allRegs.map((d: any) => (
                      <tr key={d._id.toString()} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-black">{d.fullName || "-"}</td>
                        <td className="px-6 py-4 text-gray-600">{d.email || "-"}</td>
                        <td className="px-6 py-4 text-gray-600">{d.education || "-"}</td>
                        <td className="px-6 py-4 text-gray-600">{d.profession || "-"}</td>
                        <td className="px-6 py-4 text-gray-600 max-w-xs truncate" title={d.purpose}>{d.purpose || "-"}</td>
                        <td className="px-6 py-4 text-gray-600">
                          {d.interest_admission && d.interest_sourcing ? "Both" : d.interest_admission ? "Admission" : d.interest_sourcing ? "Sourcing" : "None"}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {(d.fileUrl || d.fileData) ? (
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Yes</span>
                          ) : (
                            <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs font-bold rounded">No</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {new Date(d.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
