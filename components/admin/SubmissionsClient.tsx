"use client";

import React, { useEffect, useMemo, useState } from "react";

export const SubmissionsClient: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [educationFilter, setEducationFilter] = useState("");
  const [todayOnly, setTodayOnly] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/admin/submissions")
      .then((r) => r.json())
      .then((j) => {
        if (j?.ok) setData(j.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Fixed education levels (matches RegistrationForm options)
  const educationsList = [
    "High School",
    "Bachelor's",
    "Master's",
    "PhD",
    "Other",
  ];

  const filtered = useMemo(() => {
    return data.filter((d) => {
      if (educationFilter && d.education !== educationFilter) return false;
      // profession filter removed per request
      if (todayOnly) {
        const created = new Date(d.createdAt);
        const now = new Date();
        if (
          created.getFullYear() !== now.getFullYear() ||
          created.getMonth() !== now.getMonth() ||
          created.getDate() !== now.getDate()
        )
          return false;
      }
      if (search) {
        const q = search.toLowerCase();
        return (
          (d.fullName || "").toLowerCase().includes(q) ||
          (d.email || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [data, search, educationFilter, todayOnly]);

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-black flex items-center gap-2 tracking-tight leading-tight">
            User Responses{" "}
            <span className="text-gray-500">({filtered.length})</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            View all submissions, filter by date or education, and inspect full
            responses.
          </p>
        </div>
        <div className="relative">
          <svg
            className="w-4 h-4 text-gray-400 absolute left-3 top-2.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-72 pl-9 pr-4 py-2 border border-gray-200 rounded text-sm bg-white outline-none focus:border-gray-400 transition-colors shadow-sm"
          />
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded shadow-sm mb-6 px-5 py-3.5 flex flex-wrap gap-4 items-center">
        <div className="text-xs font-bold text-gray-500 tracking-wider">
          FILTERS:
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={todayOnly}
            onChange={(e) => setTodayOnly(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm">Today only</span>
        </label>
        <select
          value={educationFilter}
          onChange={(e) => setEducationFilter(e.target.value)}
          className="border border-gray-200 rounded text-sm font-medium text-gray-700 bg-white px-3 py-1.5 focus:outline-none focus:border-gray-400"
        >
          <option value="">All Education Levels</option>
          {educationsList.map((ex) => (
            <option key={ex} value={ex}>
              {ex}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setEducationFilter("");
            setTodayOnly(false);
            setSearch("");
          }}
          className="text-sm bg-white border border-gray-200 px-3 py-1 rounded hover:bg-gray-50"
        >
          Reset
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-black tracking-tight">
            User Directory
          </h2>
          <div className="text-sm text-gray-500 font-medium">
            Showing {filtered.length} of {data.length} users
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">
                  NAME
                </th>
                <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">
                  CONTACT
                </th>
                <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">
                  EDUCATION
                </th>
                <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">
                  PURPOSE
                </th>
                <th className="px-6 py-4 font-bold text-gray-500 text-xs tracking-wider">
                  REGISTERED
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-gray-500 font-medium"
                  >
                    Loading data...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-gray-500 font-medium"
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                filtered.map((d) => (
                  <tr
                    key={d._id}
                    onClick={() => setSelected(d)}
                    className="hover:bg-gray-50 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(d);
                        }}
                        className="font-bold text-black block tracking-tight text-left"
                      >
                        {d.fullName || "N/A"}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {d.email}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <div className="text-[13px]">{d.education || "-"}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <span className="text-[13px]">{d.purpose || "-"}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-[13px]">
                      {new Date(d.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                      <br />
                      {new Date(d.createdAt).toLocaleString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setSelected(null)}
          />
          <div className="relative bg-white rounded-lg shadow-lg w-[90vw] h-[90vh] overflow-auto z-60">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h3 className="text-lg font-bold">Full Response</h3>
              <div className="flex items-center gap-2">
                <a
                  href={`/admin/submissions/${selected._id}`}
                  className="text-sm text-gray-600 underline"
                >
                  Open full page
                </a>
                <button
                  onClick={() => setSelected(null)}
                  className="text-sm bg-white border px-3 py-1 rounded"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
              <div>
                <div className="text-xs text-gray-500 mb-1 font-medium">
                  Full Name
                </div>
                <div className="font-semibold text-[15px] mb-3">
                  {selected.fullName || "-"}
                </div>

                <div className="text-xs text-gray-500 mb-1 font-medium">
                  Email
                </div>
                <div className="font-semibold text-[15px] mb-3">
                  {selected.email || "-"}
                </div>

                <div className="text-xs text-gray-500 mb-1 font-medium">
                  Education
                </div>
                <div className="font-semibold text-[15px] mb-3">
                  {selected.education || "-"}
                </div>

                <div className="text-xs text-gray-500 mb-1 font-medium">
                  Profession
                </div>
                <div className="font-semibold text-[15px] mb-3">
                  {selected.profession || "-"}
                </div>

                <div className="text-xs text-gray-500 mb-1 font-medium">
                  Purpose
                </div>
                <div className="font-semibold text-[15px] mb-3">
                  {selected.purpose || "-"}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1 font-medium">
                  Interest
                </div>
                <div className="font-semibold text-[15px] mb-3">
                  {selected.interest_admission && selected.interest_sourcing
                    ? "Both"
                    : selected.interest_admission
                      ? "Admission"
                      : selected.interest_sourcing
                        ? "Sourcing"
                        : "None"}
                </div>

                <div className="text-xs text-gray-500 mb-1 font-medium">
                  Submitted At
                </div>
                <div className="font-semibold text-[15px] mb-3">
                  {new Date(selected.createdAt).toLocaleString()}
                </div>

                {selected.fileUrl && (
                  <div>
                    <div className="text-xs text-gray-500 mb-2 font-medium">
                      Uploaded Screenshot
                    </div>
                    <div className="border rounded p-2 bg-[#f9fafb] flex justify-center">
                      <img
                        src={selected.fileUrl}
                        alt="screenshot"
                        className="max-h-[60vh] object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
