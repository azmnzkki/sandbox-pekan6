"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WaitlistSchema, WaitlistFormValues } from "@/lib/Validations";
import Link from "next/link";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function WaitlistForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(WaitlistSchema),
    mode: "onTouched",
  });

  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const mutation = useMutation({
    mutationFn: async (data: WaitlistFormValues) => {
      const res = await fetch("https://azman-waitlist.free.beeceptor.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // ✅ Perbaikan typo
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Gagal Mengirim Data");
      }

      try {
        return await res.json();
      } catch {
        return null;
      }
    },
    onSuccess: () => {
      toast.success("✅ Pendaftaran Berhasil");
      setStatus("success");
      reset();
      setTimeout(() => setStatus(null), 3000);
    },
    onError: () => {
      toast.error("❌ Gagal Mengirim Data. Coba Lagi");
      setStatus("error");
      setTimeout(() => setStatus(null), 3000);
    },
  });

  const onSubmit = (data: WaitlistFormValues) => {
    mutation.mutate(data);
  };

  return (
    <div className="w-full max-w-md">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <div>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="Masukan Email Anda"
            aria-invalid={!!errors.email || undefined}
            className="w-full px-4 py-3 rounded-md bg-[#0b1a1b] text-white border border-[#8DEB02] focus:outline-none focus:ring-2 focus:ring-[#8DEB02]"
            {...register("email")}
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1 flex items-center gap-1 text-sm text-red-500"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2">
          <input
            id="terms"
            type="checkbox"
            className="mt-1 h-4 w-4 text-indigo-600 border border-gray-300 rounded"
            {...register("terms")}
          />
          <label htmlFor="terms" className="text-slate-200 text-sm select-none">
            Saya Setuju dengan{" "}
            <Link href="/" className="underline">
              Syarat & Ketentuan
            </Link>
            .
          </label>
        </div>

        {errors.terms && (
          <p
            id="terms-error"
            role="alert"
            className="text-red-400 text-sm flex items-center gap-1"
          >
            {errors.terms.message}
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="bg-[#8DEB02] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#426d02] transition-colors disabled:bg-[#76c402] cursor-pointer flex items-center justify-center gap-2"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Memproses...
            </>
          ) : (
            "Daftar Tunggu"
          )}
        </button>
      </form>

      {/* ✅ Animasi feedback sukses/gagal */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-4 flex items-center gap-2 text-green-500"
          >
            <CheckCircle2 className="w-5 h-5" />
            <p>Pendaftaran berhasil! 🎉</p>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-4 flex items-center gap-2 text-red-500"
          >
            <XCircle className="w-5 h-5" />
            <p>Gagal mengirim data. Coba lagi!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
