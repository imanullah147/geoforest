import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { motion } from "framer-motion";
import getScrollAnimation from "../utils/getScrollAnimation";
import ScrollAnimationWrapper from "./Layout/ScrollAnimationWrapper";
import ButtonOutline from "./misc/ButtonOutline";
import ButtonPrimary from "./misc/ButtonPrimary";
import Galery from "./Galery";

const Service = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // === FETCH DATA KATEGORI ===
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/services-category`
        );
        setCategories(res.data?.data || []);
      } catch (error) {
        console.error("Gagal memuat kategori layanan:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div
      className="bg-gradient-to-b from-white-300 to-white-500 w-full py-20"
      id="services"
    >
      <div className="max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto flex flex-col w-full text-center justify-center">
        {/* === HEADER === */}
        <ScrollAnimationWrapper>
          <motion.h3
            variants={scrollAnimation}
            className="text-2xl sm:text-3xl lg:text-4xl font-medium text-green-700 leading-relaxed"
          >
            Layanan GeoForest
          </motion.h3>
          <motion.p
            variants={scrollAnimation}
            className="leading-normal w-10/12 sm:w-7/12 lg:w-6/12 mx-auto my-2 text-center text-gray-600"
          >
            Kami menyediakan berbagai layanan pemetaan, survei udara, dan
            analisis lingkungan yang akurat untuk mendukung pengelolaan sumber
            daya alam secara berkelanjutan.
          </motion.p>
        </ScrollAnimationWrapper>

        {/* === DAFTAR KATEGORI === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-8 lg:py-12">
          {loading ? (
            <p className="col-span-3 text-gray-500 text-center">
              Memuat kategori layanan...
            </p>
          ) : categories.length > 0 ? (
            categories.map((cat) => (
              <ScrollAnimationWrapper key={cat.id}>
                <motion.div
                  variants={scrollAnimation}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                  className="flex flex-col border border-gray-200 rounded-xl p-6 bg-white shadow-sm hover:shadow-lg transition-shadow duration-200"
                >
                  {/* === HEADER KATEGORI === */}
                  <div className="flex flex-col items-center mb-4">
                    <Image
                      src={
                        typeof cat.icon === "string" &&
                        cat.icon.startsWith("http")
                          ? cat.icon
                          : "/assets/home.png"
                      }
                      width={30}
                      height={30}
                      alt={cat.title || "Kategori Layanan"}
                      className="rounded-lg mb-4"
                    />
                    <h4 className="text-xl text-green-700 font-semibold mb-1 mt-2">
                      {cat.title}
                    </h4>
                    <p className="text-gray-600 text-sm text-center mb-2">
                      {cat.description || "Deskripsi kategori belum tersedia."}
                    </p>
                    <p className="text-gray-500 text-xs italic">
                      {cat.services?.length || 0} layanan tersedia
                    </p>
                  </div>

                  {/* === LIST SERVICE DALAM KATEGORI === */}
                  <div className="border-t border-gray-100 pt-4 mt-2 space-y-3">
                    {cat.services && cat.services.length > 0 ? (
                      cat.services.map((svc) => (
                        <div
                          key={svc.id}
                          className="text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                        >
                          <p className="text-green-700 font-medium text-sm">
                            {svc.title}
                          </p>
                          <p className="text-gray-600 text-xs">
                            {svc.description || "Deskripsi belum tersedia."}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm text-center">
                        Belum ada layanan di kategori ini.
                      </p>
                    )}
                  </div>

                  {/* === BUTTON CTA === */}
                  <div className="mt-6 flex justify-center">
                    <ButtonOutline>Pelajari</ButtonOutline>
                  </div>
                </motion.div>
              </ScrollAnimationWrapper>
            ))
          ) : (
            <p className="col-span-3 text-gray-500 text-center">
              Belum ada kategori layanan.
            </p>
          )}
        </div>

        {/* === GALERI & CTA === */}
        <div className="flex flex-col w-full my-16" id="galeri">
          <ScrollAnimationWrapper className="w-full flex flex-col py-12">
            <motion.div variants={scrollAnimation}>
              <Galery />
            </motion.div>
          </ScrollAnimationWrapper>

          {/* === CTA SECTION === */}
          <ScrollAnimationWrapper className="relative w-full mt-16">
            <motion.div variants={scrollAnimation} custom={{ duration: 3 }}>
              <div className="absolute rounded-xl py-8 sm:py-14 px-6 sm:px-12 lg:px-16 w-full flex flex-col sm:flex-row justify-between items-center z-10 bg-white-500 shadow-md">
                <div className="flex flex-col text-left w-10/12 sm:w-7/12 lg:w-5/12 mb-6 sm:mb-0">
                  <h5 className="text-green-700 text-xl sm:text-2xl lg:text-3xl leading-relaxed font-medium">
                    Butuh Jasa Pemetaan Profesional?
                  </h5>
                  <p className="text-gray-600 mt-2">
                    Hubungi tim <b>GeoForest</b> sekarang untuk konsultasi
                    gratis dan temukan solusi pemetaan terbaik untuk kebutuhan
                    Anda.
                  </p>
                </div>
                <ButtonPrimary>Hubungi Kami</ButtonPrimary>
              </div>
              <div
                className="absolute bg-green-700 opacity-5 w-11/12 rounded-lg h-60 sm:h-56 top-0 mt-8 mx-auto left-0 right-0"
                style={{ filter: "blur(114px)" }}
              ></div>
            </motion.div>
          </ScrollAnimationWrapper>
        </div>
      </div>
    </div>
  );
};

export default Service;
