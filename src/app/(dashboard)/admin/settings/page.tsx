"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";
import { SettingsPanel } from "@/components/admin/SettingsPanel";

export const dynamic = 'force-dynamic';

export default function AdminSettingsPage() {
  const mockUser = {
    name: "Admin User",
    email: "admin@studio.com",
    avatar: "/avatars/admin.jpg",
    role: "ADMIN",
  };

  return (
    <AdminLayout user={mockUser} notifications={3}>
      <SettingsPanel />
    </AdminLayout>
  );
}