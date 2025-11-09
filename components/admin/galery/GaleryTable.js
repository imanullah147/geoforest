import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";

export default function GaleryTable({ data, loading, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto bg-white shadow rounded-lg border border-gray-100">
      <table className="min-w-full border-collapse text-sm">
        <thead className="bg-green-100 text-green-800 text-left">
          <tr>
            <th className="px-4 py-3">No</th>
            <th className="px-4 py-3">Gambar</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Dibuat</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={5} className="text-center py-6 text-gray-500">
                Memuat data galeri...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center py-6 text-gray-500">
                Belum ada data galeri.
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-green-50 transition-all border-b last:border-0"
              >
                <td className="px-4 py-3 align-middle text-gray-700">
                  {index + 1}
                </td>

                <td className="px-4 py-3 align-middle">
                  <div className="w-16 h-16 flex items-center justify-center">
                    <Image
                      src={item.url}
                      alt={`Galeri ${item.id}`}
                      width={64}
                      height={64}
                      className="object-cover rounded-md border"
                    />
                  </div>
                </td>

                <td className="px-4 py-3 align-middle">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.status === 1
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {item.status === 1 ? "Aktif" : "Nonaktif"}
                  </span>
                </td>

                <td className="px-4 py-3 align-middle text-gray-600">
                  {new Date(item.createdAt).toLocaleString("id-ID", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </td>

                <td className="px-4 py-3 align-middle text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-semibold transition"
                    >
                      <Pencil className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm font-semibold transition"
                    >
                      <Trash2 className="w-4 h-4" />
                      Hapus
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
