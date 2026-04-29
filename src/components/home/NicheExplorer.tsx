"use client";

import React, { useState } from "react";
import Container from "../shared/Container";

// import Store from "../icons/Store";
import Image from "next/image";
import { BsBoxSeam } from "react-icons/bs";
import Niche from "../shared/skeletonLoading/Niche";
import { useRouter } from "next/navigation";
import Brand from "../icons/Brand";
import Category from "../icons/Category";

/* ---------- TYPES (simple & safe) ---------- */

type NicheType = "Brand" | "Category";

type BrandType = {
  title: string;
  logo?: {
    url?: string;
    public_id?: string;
  };
  products?: any[];
  tags?: string[];
};

type CategoryType = {
  title: string;
  thumbnail?: {
    url?: string;
    public_id?: string;
  };
  products?: any[];
  tags?: string[];
};

/* ---------- COMPONENT ---------- */

const NicheExplorer = () => {
  const router = useRouter();

  type NicheItem = {
    title: NicheType;
    icon: React.ReactNode;
  };

  const niches: NicheItem[] = [
    { title: "Brand", icon: <Brand /> },
    { title: "Category", icon: <Category /> },
  ];

  const [selectedNiche, setSelectedNiche] = useState<NicheType>("Category");

  /* ---------- MOCK DATA (empty for now) ---------- */

  const brands: BrandType[] = [];
  const categories: CategoryType[] = [];

  const fetchingBrands = false;

  /* ---------- UI ---------- */

  return (
    <Container>
      <section className="flex flex-col gap-y-10">
        <h1 className="text-4xl">
          Top Exploring. <span>By Niche</span>
        </h1>

        <div className="bg-neutral-100/70 rounded-primary lg:p-24 md:p-12 p-6 flex flex-col gap-y-12">
          {/* FILTER BUTTONS */}
          <div className="flex justify-center overflow-x-auto">
            <div className="flex gap-x-4 border p-1 rounded-secondary bg-white scrollbar-hide">
              {niches.map((niche, index) => (
                <button
                  key={index}
                  className={
                    "text-sm flex items-center gap-x-1 px-8 py-2 rounded-secondary border border-transparent " +
                    (selectedNiche === niche.title
                      ? "bg-black text-white"
                      : "text-black")
                  }
                  onClick={() => setSelectedNiche(niche.title)}
                >
                  {niche.icon}
                  {niche.title}
                </button>
              ))}
            </div>
          </div>

          {/* GRID */}
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
            {/* ---------- BRAND ---------- */}
            {selectedNiche === "Brand" &&
              (fetchingBrands || brands.length === 0 ? (
                <>
                  {[1, 2, 3, 4].map((_, index) => (
                    <Niche key={index} />
                  ))}
                </>
              ) : (
                brands.slice(0, 6).map((brand, index) => (
                  <div
                    key={index}
                    onClick={() => router.push("/products")}
                    className="cursor-pointer group border p-4 rounded-primary flex flex-col gap-y-4 hover:border-black transition-colors bg-white"
                  >
                    <Image
                      src={brand.logo?.url || "/fallback.png"}
                      alt={brand.logo?.public_id || "brand"}
                      width={50}
                      height={50}
                      className="rounded h-[50px] w-[50px] object-cover"
                    />

                    <div>
                      <h2 className="text-xl">{brand.title}</h2>
                      <p className="flex items-center gap-x-1">
                        <BsBoxSeam />
                        <span className="text-xs group-hover:text-indigo-500">
                          {brand.products?.length || 0} Products
                        </span>
                      </p>
                    </div>

                    <div className="flex gap-1 overflow-x-auto scrollbar-hide">
                      {brand.tags?.map((tag, i) => (
                        <span
                          key={i}
                          className="border text-xs px-1 py-0.5 rounded whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              ))}

            {/* ---------- CATEGORY ---------- */}
            {selectedNiche === "Category" &&
              (categories.length === 0 ? (
                <>
                  {[1, 2, 3, 4].map((_, index) => (
                    <Niche key={index} />
                  ))}
                </>
              ) : (
                categories.slice(0, 6).map((category, index) => (
                  <div
                    key={index}
                    onClick={() => router.push("/products")}
                    className="cursor-pointer group border p-4 rounded-primary flex flex-col gap-y-4 hover:border-black transition-colors bg-white"
                  >
                    <Image
                      src={category.thumbnail?.url || "/fallback.png"}
                      alt={category.thumbnail?.public_id || "category"}
                      width={50}
                      height={50}
                      className="rounded h-[50px] w-[50px] object-cover"
                    />

                    <div>
                      <h2 className="text-xl">{category.title}</h2>
                      <p className="flex items-center gap-x-1">
                        <BsBoxSeam />
                        <span className="text-xs group-hover:text-indigo-500">
                          {category.products?.length || 0} Products
                        </span>
                      </p>
                    </div>

                    <div className="flex gap-1 overflow-x-auto scrollbar-hide">
                      {category.tags?.map((tag, i) => (
                        <span
                          key={i}
                          className="border text-xs px-1 py-0.5 rounded whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              ))}
          </div>
        </div>
      </section>
    </Container>
  );
};

export default NicheExplorer;
