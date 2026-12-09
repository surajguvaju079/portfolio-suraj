"use client";
import { Printer } from "lucide-react";
export default function PrintButton() {
  return (
    <button className="button button-outline" onClick={() => window.print()}>
      <Printer size={17} /> Print / save PDF
    </button>
  );
}
