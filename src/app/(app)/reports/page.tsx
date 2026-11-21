"use client";

import InfoTip from "@/components/InfoTip";
import Link from "next/link";
import { REPORT_DEFINITIONS } from "@/lib/reportsData";

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-navy">Reports</h1>
          <InfoTip title="Reports">
            <p>Ready-to-share reports built from your billing, AR and retention data.</p>
            <p>Press <strong>View report</strong> on one to open it.</p>
          </InfoTip>
        </div>
        <p className="mt-1 text-sm text-gray-500">
          Pull ready-to-share reports from your existing billing, AR, and retention data.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REPORT_DEFINITIONS.map((report) => {
          return (
            <Link
              key={report.id}
              href={report.href}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-colors hover:border-teal/40 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-base font-semibold text-navy">{report.title}</h2>
                {report.tier === "pro" && (
                  <span className="flex-none rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
                    Pro
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-gray-500">{report.description}</p>
              <div className="mt-4 text-sm font-semibold">
                <span className="text-teal">View report →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
