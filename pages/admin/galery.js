import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import GaleryTable from "../../components/admin/galery/GaleryTable";
import {
  AddGaleryModal,
  EditGaleryModal,
  DeleteGaleryModal,
} from "../../components/admin/galery/GaleryModal";
import { useGalery } from "../../hooks/useGalery";

export default function GaleryPage() {
  const {
    galeries,
    loading,
    addGalery,
    updateGalery,
    deleteGalery,
  } = useGalery();

  const [modalAdd, setModalAdd] = useState(false);
  const [modalEdit, setModalEdit] = useState(null);
  const [modalDelete, setModalDelete] = useState(null);

  return (
    <AdminLayout title="Galeri">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-green-700">
          Manajemen Galeri
        </h2>
        <button
          onClick={() => setModalAdd(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
        >
          + Tambah Gambar
        </button>
      </div>

      <GaleryTable
        data={galeries}
        loading={loading}
        onEdit={setModalEdit}
        onDelete={setModalDelete}
      />

      {modalAdd && (
        <AddGaleryModal
          onClose={() => setModalAdd(false)}
          onSubmit={async (file, status) => {
            await addGalery(file, status);
            setModalAdd(false);
          }}
        />
      )}

      {modalEdit && (
        <EditGaleryModal
          data={modalEdit}
          onClose={() => setModalEdit(null)}
          onSubmit={async (id, status) => {
            await updateGalery(id, status);
            setModalEdit(null);
          }}
        />
      )}

      {modalDelete && (
        <DeleteGaleryModal
          data={modalDelete}
          onClose={() => setModalDelete(null)}
          onConfirm={async (id) => {
            await deleteGalery(id);
            setModalDelete(null);
          }}
        />
      )}
    </AdminLayout>
  );
}
