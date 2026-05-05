"use client";

import React, { useEffect, useMemo, useState } from "react";

export const SubmissionsClient: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [educationFilter, setEducationFilter] = useState("");
  const [professionFilter, setProfessionFilter] = useState("");
  const [todayOnly, setTodayOnly] = useState(false);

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

  const educations = useMemo(
    () => Array.from(new Set(data.map((d) => d.education).filter(Boolean))),
    [data],
  );
  const professions = useMemo(
    () => Array.from(new Set(data.map((d) => d.profession).filter(Boolean))),
    [data],
  );

  const filtered = useMemo(() => {
    return data.filter((d) => {
      if (educationFilter && d.education !== educationFilter) return false;
      if (
        professionFilter &&
        d.profession &&
        !d.profession.toLowerCase().includes(professionFilter.toLowerCase())
      )
        return false;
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
  }, [data, search, educationFilter, professionFilter, todayOnly]);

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
          {educations.map((ex) => (
            <option key={ex as string} value={ex as string}>
              {ex as string}
            </option>
          ))}
        </select>
        <div className="flex items-center border border-gray-200 rounded px-2">
          <input
            value={professionFilter}
            onChange={(e) => setProfessionFilter(e.target.value)}
            placeholder="Filter by profession (e.g. Engineer, Student)"
            className="text-sm px-2 py-1 outline-none"
          />
        </div>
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
                  PROFESSION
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
                    colSpan={6}
                    className="px-6 py-8 text-center text-gray-500 font-medium"
                  >
                    Loading data...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-8 text-center text-gray-500 font-medium"
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                filtered.map((d) => (
                  <tr
                    key={d._id}
                    className="hover:bg-gray-50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <a
                        href={`/admin/submissions/${d._id}`}
                        className="font-bold text-black no-underline block tracking-tight"
                      >
                        {d.fullName || "N/A"}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {d.email}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <div className="text-[13px]">{d.education || "-"}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full">
                        {d.profession || "Other"}
                      </span>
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
    </div>
  );
};
