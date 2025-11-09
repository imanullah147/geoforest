import { useState, useEffect } from "react";

export function useServiceCategory() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getAuthHeader = () => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  // === FETCH SEMUA CATEGORY ===
  const fetchServiceCategory = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/services-category`,
        {
          headers: {
            ...getAuthHeader(),
          },
        }
      );

      const json = await res.json();
      if (json?.berhasil && Array.isArray(json.data)) {
        setCategories(json.data);
      } else {
        setError(json?.pesan || "Gagal memuat data service category");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat mengambil data service category");
    } finally {
      setLoading(false);
    }
  };

  // === TAMBAH CATEGORY ===
  const addServiceCategory = async ({ title, description, icon }) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("icon", icon);

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/services-category`,
      {
        method: "POST",
        headers: {
          ...getAuthHeader(), // jangan set Content-Type manual
        },
        body: formData,
      }
    );

    const text = await res.text();
    let json;

    try {
      json = JSON.parse(text);
    } catch (err) {
      console.error("Response bukan JSON valid:", text);
      json = { berhasil: false, pesan: "Invalid JSON response", raw: text };
    }

    if (res.ok) {
      await fetchServiceCategory();
    } else {
      console.error("Upload gagal:", json);
    }

    return json;
  };

  // === UPDATE CATEGORY ===
  const updateServiceCategory = async (id, { title, description }) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/services-category/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
        body: JSON.stringify({ title, description }),
      }
    );

    const json = await res.json();
    if (res.ok) await fetchServiceCategory();
    return json;
  };

  // === HAPUS CATEGORY ===
  const deleteServiceCategory = async (id) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/services-category/${id}`,
      {
        method: "DELETE",
        headers: {
          ...getAuthHeader(),
        },
      }
    );

    const json = await res.json();
    if (res.ok) await fetchServiceCategory();
    return json;
  };

  useEffect(() => {
    fetchServiceCategory();
  }, []);

  return {
    categories,
    loading,
    error,
    fetchServiceCategory,
    addServiceCategory,
    updateServiceCategory,
    deleteServiceCategory,
  };
}
