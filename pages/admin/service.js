import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import ServiceTable from "../../components/admin/service/ServiceTable";
import {
  AddServiceModal,
  EditServiceModal,
  DeleteServiceModal,
} from "../../components/admin/service/ServiceModal";
import { useService } from "../../hooks/useService";
import { useServiceCategory } from "../../hooks/useServiceCategory";

export default function ServicePage() {
  const {
    services,
    loading,
    addService,
    updateService,
    deleteService,
  } = useService();

  const { categories } = useServiceCategory(); // untuk dropdown kategori

  const [modalAdd, setModalAdd] = useState(false);
  const [modalEdit, setModalEdit] = useState(null);
  const [modalDelete, setModalDelete] = useState(null);

  return (
    <AdminLayout title="Service">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-green-700">
          Manajemen Service
        </h2>
        <button
          onClick={() => setModalAdd(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
        >
          + Tambah Service
        </button>
      </div>

      <ServiceTable
        data={services}
        loading={loading}
        onEdit={setModalEdit}
        onDelete={setModalDelete}
      />

      {/* === Modal Tambah === */}
      {modalAdd && (
        <AddServiceModal
          categories={categories}
          onClose={() => setModalAdd(false)}
          onSubmit={async ({ category_id, title, description }) => {
            await addService(category_id, title, description);
            setModalAdd(false);
          }}
        />
      )}

      {/* === Modal Edit === */}
      {modalEdit && (
        <EditServiceModal
          data={modalEdit}
          categories={categories}
          onClose={() => setModalEdit(null)}
          onSubmit={async (id, { category_id, title, description }) => {
            await updateService(id, category_id, title, description);
            setModalEdit(null);
          }}
        />
      )}

      {/* === Modal Hapus === */}
      {modalDelete && (
        <DeleteServiceModal
          data={modalDelete}
          onClose={() => setModalDelete(null)}
          onConfirm={async (id) => {
            await deleteService(id);
            setModalDelete(null);
          }}
        />
      )}
    </AdminLayout>
  );
}
