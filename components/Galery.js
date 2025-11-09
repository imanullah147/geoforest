import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import Image from "next/image";
import axios from "axios";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react"; // ⬅️ pakai lucide

const Galery = () => {
  const [galery, setGalery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sliderRef, setSliderRef] = useState(null);

  // === SETTINGS SLIDER ===
  const settings = {
    dots: true,
    customPaging: function (i) {
      return (
        <button>
          <span className="mx-2 rounded-full h-3 w-3 block cursor-pointer bg-gray-300 hover:bg-green-600 transition-all"></span>
        </button>
      );
    },
    dotsClass: "slick-dots w-max absolute mt-6",
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  // === FETCH DATA GALERY ===
  useEffect(() => {
    const fetchGalery = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/galery?cari=&page=0&size=1000&sortField=id&sortOrder=ASC`
        );
        setGalery(res.data?.data || []);
      } catch (error) {
        console.error("Gagal memuat galeri:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGalery();
  }, []);

  return (
    <div
      className="bg-gradient-to-b from-white-300 to-white-500 w-full py-20"
      id="galery"
    >
      <div className="max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto flex flex-col w-full text-center justify-center">
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-green-700">
          Galeri GeoForest
        </h3>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto mb-10">
          Koleksi dokumentasi kegiatan pemetaan, survei udara, dan analisis
          lingkungan oleh tim{" "}
          <span className="font-semibold">GeoForest</span>.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Memuat galeri...</p>
      ) : galery.length === 0 ? (
        <p className="text-center text-gray-500">Belum ada foto galeri.</p>
      ) : (
        <>
          <Slider
            {...settings}
            arrows={false}
            ref={setSliderRef}
            className="flex items-stretch justify-items-stretch"
          >
            {galery.map((item, index) => (
              <div className="px-3 flex items-stretch" key={index}>
                <div className="hover:border-green-600 transition-all rounded-lg overflow-hidden bg-white shadow-md hover:shadow-lg w-full">
                  <div className="relative w-full h-64">
                    <Image
                      src={item.url}
                      alt={`Galeri GeoForest ${index + 1}`}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                </div>
              </div>
            ))}
          </Slider>

          {/* === PANAH NEXT & PREV === */}
          <div className="flex w-full items-center justify-end">
            <div className="flex justify-between w-auto mt-10">
              <button
                onClick={() => sliderRef?.slickPrev()}
                className="mx-4 flex items-center justify-center h-14 w-14 bg-white hover:bg-green-600 hover:text-white transition-all text-green-600 shadow-sm"
              >
                <ArrowLeftCircle className="w-6 h-6" />
              </button>
              <button
                onClick={() => sliderRef?.slickNext()}
                className="flex items-center justify-center h-14 w-14 hover:bg-green-600 hover:text-white transition-all text-green-600 shadow-sm"
              >
                <ArrowRightCircle className="w-6 h-6" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Galery;
