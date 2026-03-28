"use client";

export default function ProfilePage() {
  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        User Preferences
      </h1>
      <div className="text-center py-12">
        <span className="text-4xl block mb-3">👤</span>
        <p className="text-gray-500">Your preferences will appear here.</p>
        <p className="text-gray-400 text-sm mt-1">
          Dietary restrictions, allergens, and more.
        </p>
      </div>
    </div>
  );
}
