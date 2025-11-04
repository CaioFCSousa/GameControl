import { motion } from 'framer-motion';
import { Controller } from '@/types/controller';
import { ControllerCard } from './ControllerCard';
import { useTheme } from '@/hooks/useTheme';

interface ControllerGalleryProps {
  controllers: Controller[];
  onDetailsClick: (controller: Controller) => void;
}

export const ControllerGallery = ({ controllers, onDetailsClick }: ControllerGalleryProps) => {
  const { changeTheme } = useTheme();

  const handleSelect = (controller: Controller) => {
    changeTheme(controller.theme);
  };

  return (
    <section id="modelos" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Escolha Seu <span className="glow-text">Controle</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Clique em qualquer controle para mudar o tema da página e explorar suas características únicas
          </p>
        </motion.div>

        {/* Controllers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {controllers.map((controller, index) => (
            <motion.div
              key={controller.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <ControllerCard
                controller={controller}
                onSelect={handleSelect}
                onDetailsClick={onDetailsClick}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
