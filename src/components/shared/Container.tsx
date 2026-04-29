"use client";

import React from "react";

type Props = {
  className?: string;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>;

const Container = ({ className, children, ...props }: Props) => {
  return (
    <section
      {...props}
      className={
        "max-w-7xl mx-auto px-4 w-full" + (className ? " " + className : "")
      }
    >
      {children}
    </section>
  );
};

export default Container;
