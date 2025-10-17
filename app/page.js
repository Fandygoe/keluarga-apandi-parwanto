import Image from "next/image";

export default function HomePage() {
  return (
    <main className="container">
      <h1>👨‍👩‍👧 Keluarga Apandi Parwanto</h1>
      <p>Selamat datang di halaman keluarga kami.</p>
      <p>“Bersatu dalam kasih, tumbuh dalam kebersamaan.”</p>
      <Image
        src="/family-photo.jpg"
        alt="Foto keluarga Apandi Parwanto"
        width={180}
        height={180}
        priority
      />
    </main>
  );
}
