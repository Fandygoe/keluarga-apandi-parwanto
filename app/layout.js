export const metadata = {
  title: 'Keluarga Apandi Parwanto',
  description: 'Situs resmi keluarga besar Apandi & Parwanto.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
