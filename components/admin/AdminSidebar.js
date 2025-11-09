import { useRouter } from "next/router";
import { HomeIcon, ImageIcon, SettingsIcon, LogOutIcon } from "lucide-react";

export default function AdminSidebar({ onLogout }) {
  const router = useRouter();

  const menus = [
    {
      name: "Galeri",
      path: "/admin/galery",
      icon: <ImageIcon className="w-5 h-5 mr-3" />,
      color: "from-teal-400 to-teal-600",
    },
    {
      name: "Service Category",
      path: "/admin/service-category",
      icon: <SettingsIcon className="w-5 h-5 mr-3" />,
      color: "from-emerald-400 to-emerald-600",
    },
    {
      name: "Service",
      path: "/admin/service",
      icon: <SettingsIcon className="w-5 h-5 mr-3" />,
      color: "from-emerald-400 to-emerald-600",
    },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-white via-green-50 to-green-100 shadow-md flex flex-col">
      {/* === Header Sidebar === */}
      <div className="px-6 py-5">
        <h2 className="text-2xl font-extrabold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text inline-block">
          AksaraForest
        </h2>
      </div>

      {/* === Menu Navigation === */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menus.map((menu) => {
          const active = router.pathname === menu.path;
          return (
            <button
              onClick={() => router.push(menu.path)}
              className={`group relative w-full flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                active
                  ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-green-200 hover:text-green-800"
              }`}
            >
              {menu.icon}
              <span>{menu.name}</span>
            </button>
          );
        })}
      </nav>

      {/* === Footer Logout === */}
      <div className="p-4">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-2 rounded-lg font-medium shadow-sm hover:shadow transition-all duration-150"
        >
          <LogOutIcon className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
