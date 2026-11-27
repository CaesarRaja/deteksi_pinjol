"use client";

import { redirect } from "next/navigation";

// Portal admin terpusat: tab yang sesuai dipilih di /admin/penyelenggara.
export default function AdminRedirect() {
  redirect("/admin/penyelenggara");
}
