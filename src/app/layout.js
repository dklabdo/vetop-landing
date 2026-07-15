import './globals.css';
import { LanguageProvider } from '../i18n/LanguageContext';

export const metadata = {
  title: 'Vetop – منصة البيطرة والسوق الإلكتروني للحيوانات الأليفة',
  description: 'ابحث عن بيطريين، احجز مواعيد، تسوق المنتجات واقرأ المقالات التعليمية — كل شيء في تطبيق واحد.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
