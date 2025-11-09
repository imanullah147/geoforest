import { useState, useEffect } from "react";

export function useGalery() {
  const [galeries, setGaleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getAuthHeader = () => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchGalery = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/galery`, {
        headers: {
          ...getAuthHeader(),
        },
      });
      const json = await res.json();
      if (json?.berhasil && Array.isArray(json.data)) {
        setGaleries(json.data);
      } else {
        setError(json?.pesan || "Gagal memuat data galeri");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat mengambil data galeri");
    } finally {
      setLoading(false);
    }
  };

  const addGalery = async (file, status) => {
  const formData = new FormData();
  formData.append("photo", file);
  formData.append("status", String(status));

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/galery`, {
    method: "POST",
    headers: {
      ...getAuthHeader(), // jangan set Content-Type manual
    },
    body: formData,
  });

  // baca body cuma sekali
  const text = await res.text();

  let json;
  try {
    json = JSON.parse(text);
  } catch (err) {
    console.error("Response bukan JSON valid:", text);
    json = { berhasil: false, pesan: "Invalid JSON response", raw: text };
  }

  if (res.ok) {
    await fetchGalery();
  } else {
    console.error("Upload gagal:", json);
  }

  return json;
};


  const updateGalery = async (id, status) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/galery/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
        body: JSON.stringify({ status }),
      }
    );
    const json = await res.json();
    if (res.ok) await fetchGalery();
    return json;
  };

  const deleteGalery = async (id) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/galery/${id}`,
      {
        method: "DELETE",
        headers: {
          ...getAuthHeader(),
        },
      }
    );
    const json = await res.json();
    if (res.ok) await fetchGalery();
    return json;
  };

  useEffect(() => {
    fetchGalery();
  }, []);

  return {
    galeries,
    loading,
    error,
    fetchGalery,
    addGalery,
    updateGalery,
    deleteGalery,
  };
}
