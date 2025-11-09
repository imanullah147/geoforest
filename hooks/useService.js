import { useState, useEffect } from "react";

export function useService() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getAuthHeader = () => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services`, {
        headers: {
          ...getAuthHeader(),
        },
      });
      const json = await res.json();
      if (json?.berhasil && Array.isArray(json.data)) {
        setServices(json.data);
      } else {
        setError(json?.pesan || "Gagal memuat data service");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat mengambil data service");
    } finally {
      setLoading(false);
    }
  };

  const addService = async (categoryId, title, description) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({
        category_id: categoryId,
        title,
        description,
      }),
    });

    const json = await res.json();
    if (res.ok) await fetchServices();
    return json;
  };

  const updateService = async (id, title, description) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({ title, description }),
    });

    const json = await res.json();
    if (res.ok) await fetchServices();
    return json;
  };

  const deleteService = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services/${id}`, {
      method: "DELETE",
      headers: {
        ...getAuthHeader(),
      },
    });
    const json = await res.json();
    if (res.ok) await fetchServices();
    return json;
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return {
    services,
    loading,
    error,
    fetchServices,
    addService,
    updateService,
    deleteService,
  };
}
