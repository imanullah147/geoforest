import Image from "next/image";
import { useState } from "react";

export function AddGaleryModal({ onClose, onSubmit }) {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      setLoading(true);
      await onSubmit(file, status); // tunggu submit selesai
      onClose(); // baru tutup modal
    } catch (err) {
      console.error("Upload gagal:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Tambah Gambar Baru" onClose={!loading ? onClose : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Pilih Gambar</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            required
            disabled={loading}
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(Number(e.target.value))}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            disabled={loading}
          >
            <option value={1}>Aktif</option>
            <option value={0}>Nonaktif</option>
          </select>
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

export function EditGaleryModal({ data, onClose, onSubmit }) {
  const [status, setStatus] = useState(data.status);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await onSubmit(data.id, status); // tunggu update selesai
      onClose(); // baru tutup modal
    } catch (err) {
      console.error("Update gagal:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Edit Status Gambar" onClose={!loading ? onClose : undefined}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Image
          src={data.url}
          alt="preview"
          width={300}
          height={200}
          className="rounded-lg border"
        />
        <div>
          <label className="text-sm text-gray-600">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(Number(e.target.value))}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            disabled={loading}
          >
            <option value={1}>Aktif</option>
            <option value={0}>Nonaktif</option>
          </select>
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

export function DeleteGaleryModal({ data, onClose, onConfirm }) {
  return (
    <Modal title="Hapus Gambar" onClose={onClose}>
      <p className="text-gray-600 mb-4">
        Apakah kamu yakin ingin menghapus gambar ini?
      </p>
      <Image
        src={data.url}
        alt="preview"
        width={200}
        height={120}
        className="rounded-lg border mb-4"
      />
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
