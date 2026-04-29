"use client";

import React, { useEffect, useState } from "react";
import { AiFillStar } from "react-icons/ai";
import { MdFavorite } from "react-icons/md";
import Discount from "../icons/Discount";
import SoldOut from "../icons/SoldOut";
import Arrival from "../icons/Arrival";
import Image from "next/image";
import { useRouter } from "next/navigation";

/* ---------- TYPES ---------- */

type Media = {
  url?: string;
  public_id?: string;
};

type Campaign = {
  state?: "discount" | "sold-out" | "new-arrival" | "on-sale";
  title?: string;
};

type Product = {
  _id: string;
  title: string;
  price?: number;
  thumbnail?: Media;
  brand?: {
    logo?: Media;
  };
  campaign?: Campaign;
  variations?: {
    colors?: number;
    sizes?: number;
  };
};

type CardProps = {
  product: Product;
  index?: number;
} & React.HTMLAttributes<HTMLDivElement>;

/* ---------- COMPONENT ---------- */

const Card: React.FC<CardProps> = ({ product, ...rest }) => {
  const router = useRouter();

  const [isInCart, setIsInCart] = useState(false);

  /* ---------- HANDLE CART ---------- */

  useEffect(() => {
    const cart: string[] = JSON.parse(localStorage.getItem("cart") || "[]");
    setIsInCart(cart.includes(product._id));
  }, [product._id]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();

    const existingCart: string[] = JSON.parse(
      localStorage.getItem("cart") || "[]",
    );

    if (!existingCart.includes(product._id)) {
      const updatedCart = [...existingCart, product._id];
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      setIsInCart(true);
    }
  };

  /* ---------- UI ---------- */

  return (
    <div
      {...rest}
      className="cursor-pointer flex flex-col gap-y-6 group border hover:border-black transition-colors rounded-primary"
      onClick={() =>
        router.push(
          `/${product._id}?product_title=${product.title
            .replace(/ /g, "-")
            .toLowerCase()}`,
        )
      }
    >
      {/* IMAGE */}
      <div className="relative h-[200px] w-full">
        <Image
          src={product.thumbnail?.url || "/fallback.png"}
          alt={product.thumbnail?.public_id || "product"}
          width={296}
          height={200}
          className="h-[200px] w-full object-cover rounded-t-primary"
        />

        {/* BRAND LOGO */}
        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Logo
            src={product.brand?.logo?.url}
            alt={product.brand?.logo?.public_id}
          />
        </div>

        {/* CAMPAIGN */}
        {product.campaign && (
          <span className="text-xs bg-white/80 px-2.5 py-0.5 rounded-xl absolute bottom-4 right-4">
            {product.campaign.state === "discount" && (
              <span className="flex items-center gap-x-1">
                <Discount /> {product.campaign.title}
              </span>
            )}
            {product.campaign.state === "sold-out" && (
              <span className="flex items-center gap-x-1">
                <SoldOut /> {product.campaign.title}
              </span>
            )}
            {(product.campaign.state === "new-arrival" ||
              product.campaign.state === "on-sale") && (
              <span className="flex items-center gap-x-1">
                <Arrival /> {product.campaign.title}
              </span>
            )}
          </span>
        )}

        {/* FAVORITE BUTTON */}
        <button
          onClick={handleAddToCart}
          className="bg-white shadow p-1 absolute bottom-4 left-4 rounded-secondary opacity-0 group-hover:opacity-100"
        >
          <MdFavorite
            className={`w-5 h-5 ${isInCart ? "text-red-500" : "text-black"}`}
          />
        </button>
      </div>

      {/* CONTENT */}
      <article className="flex flex-col gap-y-3.5 px-4">
        <div className="flex items-center gap-x-1.5">
          <Badge className="text-indigo-800 bg-indigo-100">
            {product.variations?.colors || 0} Colors
          </Badge>

          <div className="h-5 border-l w-[1px]" />

          <Badge className="text-purple-800 bg-purple-100">
            {product.variations?.sizes || 0} Sizes
          </Badge>
        </div>

        <div className="flex flex-col gap-y-4">
          <h2 className="line-clamp-1">{product.title}</h2>

          <div className="flex justify-between items-end">
            <span className="border-2 border-green-500 rounded px-2 py-1 text-sm">
              <span className="text-green-500">${product.price || 0}.00</span>
            </span>

            <span className="flex items-center gap-x-0.5">
              <AiFillStar className="text-[#ffc242]" />
              <span className="text-sm">
                {Math.floor(Math.random() * 400) + 100}
              </span>
            </span>
          </div>
        </div>
      </article>
    </div>
  );
};

/* ---------- SUB COMPONENTS ---------- */

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLSpanElement>;

function Badge({ children, className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={`px-3 py-1 rounded-primary text-xs w-fit ${className || ""}`}
    >
      {children}
    </span>
  );
}

type LogoProps = {
  src?: string;
  alt?: string;
  className?: string;
} & React.ComponentProps<typeof Image>;

function Logo({ src, alt, className, ...props }: LogoProps) {
  if (!src) return null;

  return (
    <Image
      {...props}
      src={src}
      alt={alt || "logo"}
      width={30}
      height={30}
      className={`w-[30px] h-[30px] object-cover rounded shadow ${
        className || ""
      }`}
    />
  );
}

export default Card;
