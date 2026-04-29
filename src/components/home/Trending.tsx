"use client";

import React from "react";
import Container from "../shared/Container";
import Card from "../shared/Card";
import Spinner from "../shared/Spinner";
import ProductCard from "../shared/skeletonLoading/ProductCard";
import Link from "next/link";

/* ---------- TYPES ---------- */

type Product = {
  id: string;
  title: string;
  thumbnail?: {
    url?: string;
  };
  price?: number;
};

/* ---------- COMPONENT ---------- */

const Trending: React.FC = () => {
  // 👇 replace with real API later
  const products: Product[] = [];

  return (
    <Container>
      <section className="flex flex-col gap-y-10">
        {/* HEADER */}
        <div className="flex flex-col gap-y-1">
          <h1 className="text-4xl">
            What&rsquo;s <span>Trending Now</span>
          </h1>
          <p className="text-base">
            Discover the most trending products in Canim.
          </p>
        </div>

        {/* CONTENT */}
        <div className="flex flex-col gap-y-12">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 md:gap-x-6 gap-y-8">
            {products.length === 0 ? (
              <>
                {[1, 2, 3, 4].map((_, index) => (
                  <ProductCard key={index} />
                ))}
              </>
            ) : (
              <>
                {products.slice(-8).map((product) => (
                  <Card key={product.id} product={product} />
                ))}
              </>
            )}
          </div>

          {/* BUTTON */}
          <Link href="/products">
            <button className="px-8 py-4 border border-black rounded-secondary bg-black hover:bg-black/90 text-white transition-colors drop-shadow w-fit mx-auto flex items-center gap-x-2">
              <Spinner /> Show Me More
            </button>
          </Link>
        </div>
      </section>
    </Container>
  );
};

export default Trending;
