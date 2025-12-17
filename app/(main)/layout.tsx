import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SkipToContent from "@/components/accessibility/SkipToContent";
import AppointmentWrapper from "@/components/AppointmentWrapper";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SkipToContent />
      <Navbar />
      <main id="main-content" className="min-h-screen pt-20" role="main" aria-label="Main content">
        {children}
      </main>
      <Footer />
      <AppointmentWrapper />
    </>
  );
}
