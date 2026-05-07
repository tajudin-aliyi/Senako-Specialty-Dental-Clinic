"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";
import ClinicLogo from "@/components/ui/ClinicLogo";

const Search = () => {
  return (
    <div className="flex items-center gap-2 border border-slate-200 rounded-xl bg-white px-3 py-2">
      <ClinicLogo />
      <SearchIcon className="text-slate-400" size={18} />
      <Input placeholder="Search services, doctors, etc." className="border-0 focus:ring-0" />
    </div>
  );
};

export default Search;