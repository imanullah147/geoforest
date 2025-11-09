import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import ServiceCategoryTable from "../../components/admin/service-category/ServiceCategoryTable";
import {
  AddServiceCategoryModal,
  EditServiceCategoryModal,
  DeleteServiceCategoryModal,
} from "../../components/admin/service-category/ServiceCategoryModal";
import { useServiceCategory } from "../../hooks/useServiceCategory";

export default function ServiceCategoryPage() {
  const {
    categories,
    loading,
    addServiceCategory,
    updateServiceCategory,
    deleteServiceCategory,
  } = useServiceCategory();

  const [modalAdd, setModalAdd] = useState(false);
  const [modalEdit, setModalEdit] = useState(null);
  const [modalDelete, setModalDelete] = useState(null);

  return (
    <AdminLayout title="Service Category">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-green-700">
          Manajemen Service Category
        </h2>
        <button
          onClick={() => setModalAdd(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
        >
          + Tambah Category
        </button>
      </div>

      <ServiceCategoryTable
        data={categories}
        loading={loading}
        onEdit={setModalEdit}
        onDelete={setModalDelete}
      />

      {modalAdd && (
        <AddServiceCategoryModal
          onClose={() => setModalAdd(false)}
          onSubmit={async ({ title, description, icon }) => {
            await addServiceCategory({ title, description, icon });
            setModalAdd(false);
          }}
        />
      )}

      {modalEdit && (
        <EditServiceCategoryModal
          data={modalEdit}
          onClose={() => setModalEdit(null)}
          onSubmit={async (id, body) => {
            await updateServiceCategory(id, body);
            setModalEdit(null);
          }}
        />
      )}

      {modalDelete && (
        <DeleteServiceCategoryModal
          data={modalDelete}
          onClose={() => setModalDelete(null)}
          onConfirm={async (id) => {
            await deleteServiceCategory(id);
            setModalDelete(null);
          }}
        />
      )}
    </AdminLayout>
  );
}
