"use client";

export default function HistoryPage() {
  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Past Recipes</h1>
      <div className="text-center py-12">
        <span className="text-4xl block mb-3">📋</span>
        <p className="text-gray-500">No shopping history yet.</p>
        <p className="text-gray-400 text-sm mt-1">
          Your past shopping trips will appear here.
        </p>
      </div>
    </div>
  );
}
