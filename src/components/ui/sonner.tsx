"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme, position, ...rest } = props;
  return (
    <Sonner
      theme={theme ?? "dark"}
      position={position ?? "top-left"}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "group-[.toaster]:bg-zinc-950 group-[.toaster]:text-white group-[.toaster]:border-white/10 group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-white/40",
          actionButton: "group-[.toast]:bg-white group-[.toast]:text-black",
          cancelButton: "group-[.toast]:bg-white/10 group-[.toast]:text-white",
        },
      }}
      {...rest}
    />
  );
};

export { Toaster };