"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BrandFooter from "@/components/BrandFooter";

export default function TextMePage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setSent(true);
  };

  return (
    <div className="py-4">
      <button
        onClick={() => router.back()}
        className="text-[#008c5a] text-sm mb-3 hover:underline"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Send to your phone
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        We&apos;ll text your shopping list so you have it on the go.
      </p>

      <input
        type="tel"
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#008c5a] focus:ring-1 focus:ring-[#008c5a] mb-4"
      />

      <button
        onClick={handleSend}
        disabled={!phone.trim()}
        className="w-full bg-[#008c5a] text-white py-3 rounded-full font-semibold hover:bg-[#007a4e] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Send Text
      </button>

      {sent && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm text-center">
          Text sent! Check your phone.
        </div>
      )}

      <BrandFooter />
    </div>
  );
}
