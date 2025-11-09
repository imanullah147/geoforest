import { useState } from "react";
import Image from "next/image";

export function AddServiceCategoryModal({ onClose, onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !icon) return;

    try {
      setLoading(true);
      await onSubmit({ title, description, icon });
      onClose();
    } catch (err) {
      console.error("Gagal tambah category:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Tambah Service Category" onClose={!loading ? onClose : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Judul</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            placeholder="Contoh: Pemetaan Hutan"
            required
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Deskripsi</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            rows="3"
            placeholder="Deskripsikan layanan..."
            required
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Icon</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setIcon(e.target.files?.[0] || null)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`w-full flex items-center justify-center py-2 rounded-lg text-white transition ${
            loading
              ? "bg-green-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? (
            <>
              <span className="loader mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Menyimpan...
            </>
          ) : (
            "Simpan"
          )}
        </button>
      </form>
    </Modal>
  );
}

export function EditServiceCategoryModal({ data, onClose, onSubmit }) {
  const [title, setTitle] = useState(data.title);
  const [description, setDescription] = useState(data.description);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await onSubmit(data.id, { title, description });
      onClose();
    } catch (err) {
      console.error("Gagal update:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Edit Service Category" onClose={!loading ? onClose : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Judul</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Deskripsi</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            rows="3"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`w-full flex items-center justify-center py-2 rounded-lg text-white transition ${
            loading
              ? "bg-green-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? (
            <>
              <span className="loader mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Menyimpan...
            </>
          ) : (
            "Simpan Perubahan"
          )}
        </button>
      </form>
    </Modal>
  );
}

export function DeleteServiceCategoryModal({ data, onClose, onConfirm }) {
  return (
    <Modal title="Hapus Service Category" onClose={onClose}>
      <p className="text-gray-600 mb-4">
        Apakah kamu yakin ingin menghapus service category ini?
      </p>
      <div className="flex items-center gap-3 mb-4">
        <Image
          src={data.icon}
          alt="icon"
          width={50}
          height={50}
          className="rounded-md border"
        />
        <span className="font-semibold text-gray-700">{data.title}</span>
      </div>
      <div className="flex justify-end gap-2">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg border text-gray-600"
        >
          Batal
        </button>
        <button
          onClick={() => onConfirm(data.id)}
          className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Hapus
        </button>
      </div>
    </Modal>
  );
}

export function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
        <h3 className="text-lg font-semibold text-green-700 mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
}
