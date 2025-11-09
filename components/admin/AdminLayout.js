import { useEffect } from "react";
import { useRouter } from "next/router";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

export default function AdminLayout({ children, title = "Dashboard" }) {
  const router = useRouter();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) router.push("/admin/login");
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("token");
    router.push("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-green-50 text-gray-800">
      <AdminSidebar onLogout={handleLogout} />
      <main className="flex-1 flex flex-col">
        <AdminHeader title={title} />
        <section className="p-8">{children}</section>
      </main>
    </div>
  );
}
