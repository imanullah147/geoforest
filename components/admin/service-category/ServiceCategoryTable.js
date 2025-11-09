import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";

export default function ServiceCategoryTable({ data, loading, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto bg-white shadow rounded-lg border border-gray-100">
      <table className="min-w-full border-collapse text-sm">
        <thead className="bg-green-100 text-green-800 text-left">
          <tr>
            <th className="px-4 py-3">No</th>
            <th className="px-4 py-3">Icon</th>
            <th className="px-4 py-3">Judul</th>
            <th className="px-4 py-3">Deskripsi</th>
            <th className="px-4 py-3">Dibuat</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={6} className="text-center py-6 text-gray-500">
                Memuat data service category...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center py-6 text-gray-500">
                Belum ada data service category.
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-green-50 transition-all border-b last:border-0"
              >
                {/* Nomor */}
                <td className="px-4 py-3 align-middle text-gray-700">
                  {index + 1}
                </td>

                {/* Icon */}
                <td className="px-4 py-3 align-middle">
                  <div className="w-14 h-14 flex items-center justify-center">
                    {item.icon && item.icon.startsWith("http") ? (
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={56}
                        height={56}
                        className="object-cover rounded-md border"
                      />
                    ) : (
                      <div className="w-[56px] h-[56px] flex items-center justify-center bg-gray-100 text-gray-400 rounded-md border text-xs">
                        N/A
                      </div>
                    )}
                  </div>
                </td>

                {/* Judul */}
                <td className="px-4 py-3 align-middle font-semibold text-gray-800">
                  {item.title}
                </td>

                {/* Deskripsi */}
                <td className="px-4 py-3 align-middle text-gray-600 max-w-xs truncate">
                  {item.description || "-"}
                </td>

                {/* Dibuat */}
                <td className="px-4 py-3 align-middle text-gray-600 whitespace-nowrap">
                  {new Date(item.createdAt).toLocaleString("id-ID", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </td>

                {/* Aksi */}
                <td className="px-4 py-3 align-middle text-right">
                  <div className="inline-flex items-center gap-3">
                    <button
                      onClick={() => onEdit(item)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-semibold transition"
                    >
                      <Pencil className="w-4 h-4" /> Edit
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm font-semibold transition"
                    >
                      <Trash2 className="w-4 h-4" /> Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
