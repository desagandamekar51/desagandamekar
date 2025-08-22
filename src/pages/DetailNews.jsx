import { useParams, Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import beritaList from "../assets/data/beritaData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons/faClock";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons/faUser";
import { faSquareFacebook } from "@fortawesome/free-brands-svg-icons";
import { faSquareWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faSquareXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";

export default function DetailNews() {
  const { slug  } = useParams();

  return (
    <>
      <Navbar />
      <section className="bg-[#FFFFF0] min-h-screen flex justify-center">
        <div className="max-w-screen-xl w-full my-8 p-9 bg-white border max-lg:border-none max-lg:my-0 rounded-xl shadow-md">
          <div className="flex max-lg:flex-col gap-6">
            {/* Konten Detail Berita */}
            <div className="w-3/4 p-4 max-lg:w-full max-lg:p-0">
              <p>
                <FontAwesomeIcon icon={faHouse} /> / berita desa Gandamekar
              </p>
              <h1 className="text-3xl max-md:text-xl max-md:text-justify font-bold my-2">
                  KKN SISDAMAS UIN Sunan Gunung Djati Bandung Kelompok 49, 50, dan 51
              </h1>
              <div className="flex my-3 gap-4 max-lg:text-sm">
                <p>
                  <FontAwesomeIcon icon={faClock} /> 2 juli 2025
                </p>
                <p>
                  <FontAwesomeIcon icon={faUser} /> Ditulis oleh Administrator
                </p>
              </div>
              <img
                className="shadow-md rounded-md mb-3"
                src="/src/assets/img/kkn1.jpg"
                alt=""
              />
              <p className="text-gray-700 text-justify">
                Pembukaan KKN Sisdamas UIN di Desa Gandamekar
                </p>
<p>
Gandamekar – Kegiatan Kuliah Kerja Nyata (KKN) SISDAMAS UIN resmi dibuka di Desa Gandamekar pada hari [tanggal lengkap]. Acara pembukaan berlangsung di Kantor Desa Gandamekar dengan penuh khidmat dan dihadiri oleh Kepala Desa Gandamekar, Bapak Aceng Warso, Dosen Pembimbing Lapangan, Drs. Tamami, perangkat desa, tokoh masyarakat, serta mahasiswa peserta KKN.
</p>
Dalam sambutannya, Kepala Desa Gandamekar, Bapak Aceng Warso, menyampaikan ucapan selamat datang kepada para mahasiswa. Beliau menegaskan bahwa kehadiran mahasiswa KKN diharapkan mampu memberikan kontribusi positif bagi masyarakat, khususnya dalam meningkatkan semangat kebersamaan serta menggali potensi yang ada di desa.
<p>
Sementara itu, Drs. Tamami selaku Dosen Pembimbing Lapangan berpesan kepada mahasiswa agar menjaga etika, berbaur dengan masyarakat, serta melaksanakan program kerja dengan penuh tanggung jawab. Menurutnya, KKN bukan hanya sekadar kewajiban akademik, melainkan juga sarana pembelajaran langsung di tengah masyarakat.
</p>
<p>
Setelah acara sambutan, kegiatan dilanjutkan dengan diskusi rembug bersama warga. Dalam forum tersebut, mahasiswa bersama pemerintah desa dan masyarakat melakukan pemetaan permasalahan yang dihadapi warga sehari-hari. Diskusi berjalan hangat, penuh keterbukaan, dan menghasilkan berbagai masukan yang akan menjadi dasar dalam penyusunan program kerja mahasiswa selama KKN berlangsung.
</p>
<p>
Dengan resmi dibukanya kegiatan ini, mahasiswa KKN SISDAMAS UIN akan melaksanakan pengabdian di Desa Gandamekar selama beberapa minggu ke depan. Besar harapan agar hasil dari diskusi bersama warga dapat diwujudkan dalam program-program yang bermanfaat dan berkelanjutan bagi masyarakat.
     </p>         

              <div className="my-2 flex gap-2">
                <p>
                  <span className="font-semibold"> Bagikan :</span>{" "}
                </p>
                <ul className="flex items-center gap-2 text-lg">
                  <li>
                    <a href="">
                      <FontAwesomeIcon icon={faSquareFacebook} />
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <FontAwesomeIcon icon={faSquareWhatsapp} />
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <FontAwesomeIcon icon={faSquareXTwitter} />
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <FontAwesomeIcon icon={faSquareLinkedin} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar Berita Lainnya */}
            <div className="w-[23%] flex flex-col gap-2 max-lg:w-full">
              <h2 className="text-xl font-semibold">Berita Lainnya</h2>

              {/* Card Berita Lain */}
              {beritaList.slice(0, 6).map((berita) => (
                <Link className="flex p-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100">
                  <img
                    className="object-cover h-20 w-20 rounded-[4px]"
                    src={berita.thumbnail}
                    alt=""
                  />
                  <div className="flex flex-col px-2 justify-between text-justify">
                    <h5 className="text-sm font-semibold text-gray-900">
                      {berita.title}
                    </h5>
                    <ul>
                      <li className="text-xs text-gray-500 mb-1 flex gap-1 items-center">
                        <FontAwesomeIcon icon={faClock} />
                        {berita.date}
                      </li>
                      <li className="text-xs text-gray-500">Administrator</li>
                    </ul>
                  </div>
                </Link>
              ))}

              {/* Tambahkan lebih banyak berita lainnya jika mau */}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
