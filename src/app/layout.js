import './globals.css';

export const metadata = {
  title: 'Vetop – Plateforme Vétérinaire & Marketplace pour Animaux',
  description: 'Trouvez des vétérinaires, réservez des hôtels pour animaux, achetez des produits et lisez des articles éducatifs – tout en une seule application.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
