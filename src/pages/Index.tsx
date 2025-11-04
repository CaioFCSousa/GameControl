import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ControllerGallery } from '@/components/ControllerGallery';
import { SpecsSection } from '@/components/SpecsSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { AboutSection } from '@/components/AboutSection';
import { CTASection } from '@/components/CTASection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ControllerModal } from '@/components/ControllerModal';
import { useFetch } from '@/hooks/useFetch';
import { useModal } from '@/hooks/useModal';
import { fetchControllers, fetchTestimonials } from '@/services/api';
import { Controller } from '@/types/controller';

const Index = () => {
  const { data: controllers, loading: controllersLoading } = useFetch(fetchControllers);
  const { data: testimonials, loading: testimonialsLoading } = useFetch(fetchTestimonials);
  const { isOpen, modalData, openModal, closeModal } = useModal<Controller>();

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <Navbar />
      
      <main>
        <Hero />
        
        {!controllersLoading && controllers && (
          <ControllerGallery 
            controllers={controllers} 
            onDetailsClick={openModal}
          />
        )}
        
        <SpecsSection />
        
        {!testimonialsLoading && testimonials && (
          <TestimonialsSection testimonials={testimonials} />
        )}
        
        <AboutSection />
        <CTASection />
        <ContactSection />
      </main>

      <Footer />

      <ControllerModal 
        controller={modalData}
        isOpen={isOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default Index;
