import * as motion from "motion/react-client";
export default function Potensi() {
  // Helper component biar animasi konsisten
  const MotionImage = ({ src, alt, delay }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      viewport={{ once: true }}
    >
      <img
        className="h-auto max-w-full rounded-lg"
        src={src}
        alt={alt}
      />
    </motion.div>
  );

  return (
    <section className="min-h-fit flex justify-center items-center px-4">
      <div className="max-w-screen-xl w-full flex flex-col gap-8">
        {/* Judul */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col"
        >
          <h2 className="text-4xl font-bold">Potensi Desa</h2>
          <p className="text-gray-600">Kegiatan Desa Gandamekar</p>
        </motion.div>

        {/* Grid Masonry */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="grid gap-4">
            <MotionImage src= "/src/assets/img/jagung.jpg" alt="Galeri 1" delay={0.1} />
            <MotionImage src= "/src/assets/img/jagung2.jpg" alt="Galeri 2" delay={0.2} />
            <MotionImage src= "/src/assets/img/sapi.jpg" alt="Galeri 3" delay={0.3} />
          </div>
          <div className="grid gap-4">
            <MotionImage src= "/src/assets/img/domba.jpg" alt="Galeri 4" delay={0.4} />
            <MotionImage src="/src/assets/img/perikanan.jpg" alt="Galeri 5" delay={0.5} />
            <MotionImage src=  "/src/assets/img/perikanan.jpg" alt="Galeri 6" delay={0.6} />
          </div>
          <div className="grid gap-4">
            <MotionImage src= "/src/assets/img/padi.jpg" alt="Galeri 7" delay={0.7} />
            <MotionImage src= "/src/assets/img/menjahit.jpg" alt="Galeri 8" delay={0.8} />
            <MotionImage src= "/src/assets/img/opak.jpg" alt="Galeri 9" delay={0.9} />
          </div>
          <div className="grid gap-4">
            <MotionImage src="/src/assets/img/opak.jpg" alt="Galeri 10" delay={1.0} />
            <MotionImage src= "/src/assets/img/kerupuk.jpg" alt="Galeri 11" delay={1.1} />
            <MotionImage src= "/src/assets/img/kebun.jpg" alt="Galeri 12" delay={1.2} />
          </div>
        </div>
      </div>
    </section>
  );
}
