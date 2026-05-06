import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";
import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";

export default async function SubmissionDetail({
  params,
}: {
  params: { id: string };
}) {
  await connectToDatabase();
  const doc = (await Registration.findById(params.id).lean()) as any;
  if (!doc) return <div className="p-8">Not found</div>;

  return (
    <div className="min-h-screen flex bg-[#f9fafb] text-black">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-12 flex justify-center items-start">
          <div className="w-full max-w-3xl bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden relative">
            <div className="px-8 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="font-bold text-xs bg-white border border-gray-200 text-black px-3 py-1.5 rounded tracking-wide">
                  User Profile
                </span>
                <span className="text-gray-500 text-sm font-medium">
                  {doc.email}'s Account
                </span>
              </div>
              <div className="flex gap-2">
                <a
                  href="/admin/submissions"
                  className="p-1.5 text-gray-400 hover:text-black transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div className="px-10 py-10 border-b border-gray-100 flex items-center gap-8">
              <div className="w-[100px] h-[100px] rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center text-[36px] font-medium text-gray-400 bg-gray-50">
                {(doc.fullName || "U").charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-[28px] font-bold tracking-tight text-black leading-none">
                  {doc.fullName}
                </h2>
                <div className="flex items-center gap-3 mt-4 text-xs font-bold text-gray-600">
                  <span className="px-2.5 py-1 bg-gray-100 rounded text-gray-700">
                    {doc.profession || "Other"}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="px-2.5 py-1 bg-gray-100 rounded text-gray-700">
                    {doc.education || "Other"}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-black">{doc.email}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12 px-10 py-10">
              <div>
                <h3 className="text-[11px] font-bold text-gray-400 tracking-wider mb-5 border-b border-gray-100 pb-3">
                  APPLICATION DETAILS
                </h3>

                <div className="space-y-5">
                  <div>
                    <div className="text-xs text-gray-500 mb-1 font-medium">
                      Purpose
                    </div>
                    <div className="font-semibold text-[15px]">
                      {doc.purpose || "N/A"}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1 font-medium">
                      Interest
                    </div>
                    <div className="font-semibold text-[15px]">
                      {doc.interest_admission && doc.interest_sourcing
                        ? "Admission & Sourcing"
                        : doc.interest_admission
                          ? "Admission"
                          : doc.interest_sourcing
                            ? "Sourcing"
                            : "-"}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold text-gray-400 tracking-wider mb-5 border-b border-gray-100 pb-3">
                  APP & DEVICE DATA
                </h3>

                <div className="space-y-5">
                  <div>
                    <div className="text-xs text-gray-500 mb-1 font-medium">
                      First Registered
                    </div>
                    <div className="font-semibold text-[15px]">
                      {new Date(doc.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1 font-medium">
                      Last Profile Update
                    </div>
                    <div className="font-semibold text-[15px]">
                      {new Date(doc.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>

                  <div className="mt-6 border border-gray-200 rounded p-3 bg-white">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-[10px] font-bold text-gray-500 flex items-center gap-2">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                        DEVICE ID HANDSHAKE
                      </div>
                      <span className="text-[10px] font-bold bg-gray-100 px-2 py-0.5 rounded tracking-wide text-gray-600">
                        WEB
                      </span>
                    </div>
                    <div className="font-mono text-xs text-gray-600 break-all bg-[#f9fafb] p-2.5 rounded border border-gray-100">
                      {doc._id.toString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-10 pb-10">
              <h3 className="text-[11px] font-bold text-gray-400 tracking-wider mb-5 flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                ASSESSMENT HISTORY (1 SUBMISSION)
              </h3>

              <div className="border border-gray-200 rounded p-5 flex items-center justify-between bg-white shadow-sm">
                <div className="flex gap-5">
                  <div className="text-gray-400 font-bold text-sm mt-0.5">
                    #1
                  </div>
                  <div>
                    <div className="font-bold text-[15px] tracking-tight">
                      Score: <span className="text-green-600">75</span>{" "}
                      <span className="text-gray-400 font-medium">· Good</span>
                    </div>
                    <div className="text-sm text-gray-400 mt-1 font-medium">
                      {new Date(doc.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
                <div className="px-4 py-1.5 bg-white border border-yellow-400 text-yellow-600 font-bold rounded text-sm">
                  75/100
                </div>
              </div>
            </div>

            {(doc.fileUrl || doc.fileData) && (
              <div className="px-10 pb-10">
                <h3 className="text-[11px] font-bold text-gray-400 tracking-wider mb-5">
                  UPLOADED FILE
                </h3>
                <div className="bg-[#f9fafb] border border-gray-200 rounded p-4 flex justify-center">
                  {doc.fileUrl ? (
                    <img
                      src={doc.fileUrl}
                      alt="screenshot"
                      className="max-h-[400px] object-contain rounded border border-gray-200 shadow-sm bg-white"
                    />
                  ) : doc.fileData ? (
                    <img
                      src={`data:${doc.fileType};base64,${Buffer.from(doc.fileData).toString("base64")}`}
                      alt="screenshot"
                      className="max-h-[400px] object-contain rounded border border-gray-200 shadow-sm bg-white"
                    />
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
