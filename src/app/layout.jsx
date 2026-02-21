import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollAnimator from '@/components/ScrollAnimator';

export const metadata = {
  title: 'Liwanag — Light for Every Family\'s ASD Journey',
  description: 'Evidence-based ASD resources, practical tools, and a growing community of Filipino parents navigating autism spectrum disorder — together.',
  keywords: 'autism, ASD, Philippines, Filipino, CFD, FRAA, ATEC, developmental pediatrician, supplements, autism resources',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <ScrollAnimator />
      </body>
    </html>
  );
}
