import Link from "next/link";
import FeaturesSection from "@/components/Features";
import Image from "next/image";
import WaitlistForm from "@/components/WaitlistForm";

export default function Page() {
  return (
    <main>
      <section
        className="relative h-screen bg-cover bg-center flex items-center px-12 md:px-16"
        style={{ backgroundImage: "url('/image/hero-image.png')" }}
      >
        <div className="relative z-10 text-left text-white  px-4">
          <h1 className="text-[58px] font-bold mb-4">
            Make your Interior more <br />
            <span className="italic">Minimalist and Mordern</span>
          </h1>
          <p className="text-[24px] mb-6 max-w-xl">
            Transform Your Space: Embrace Minimalism and Modern Elegance
          </p>
          <button className="bg-[#8DEB02] hover:bg-[#426d02] text-white font-medium rounded-lg transition-all duration-300 ease-in-out px-12 py-3 cursor-pointer">
            <Link href="/">View More</Link>
          </button>
        </div>
      </section>

      <FeaturesSection />

      <div className=" p-8 md:p-12 mt-24">
        <div className="flex mx-auto items-center justify-center">
          <div className="caption w-1/2 flex flex-col justify-center">
            <h1 className="text-white text-[48px] font-bold">
              Segera Hadir: Furnitur yang Mengubah Rumah Anda Jadi Istana
            </h1>

            <div className=" flex flex-col items-start justify-start text-start">
              <p className="text-lg text-slate-200 max-w-xl mb-8">
                Jadilah yang pertama tahu saat kami meluncur. Daftarkan email
                Anda di daftar tunggu kami dan dapatkan akses awal.
              </p>

              <WaitlistForm />

              <p className="mt-4 text-xs text-slate-400">
                Kami tidak akan mengirim spam. Anda dapat berhenti berlangganan
                kapan saja.
              </p>
            </div>
          </div>
          <div className="image w-1/2 flex items-center justify-center">
            <Image
              src="/image/coming-soon.png"
              width={400}
              height={400}
              alt="Logo"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
