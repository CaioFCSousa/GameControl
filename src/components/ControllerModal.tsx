import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Battery, Wifi, Weight, Check } from 'lucide-react';
import { Controller } from '@/types/controller';
import { Button } from '@/components/ui/button';

interface ControllerModalProps {
  controller: Controller | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ControllerModal = ({ controller, isOpen, onClose }: ControllerModalProps) => {
  if (!controller) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-background/90 backdrop-blur-md z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="bg-card border border-primary/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative neon-border">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-8 space-y-8">
                {/* Header */}
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <motion.div
                      className="text-9xl text-center"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {controller.image}
                    </motion.div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                        {controller.brand}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-primary text-primary" />
                        <span className="font-semibold">{controller.rating}</span>
                        <span className="text-muted-foreground text-sm">({controller.reviews} reviews)</span>
                      </div>
                    </div>

                    <h2 className="text-4xl font-bold glow-text">{controller.name}</h2>
                    
                    <div className="text-4xl font-bold text-primary">${controller.price}</div>

                    <Button size="lg" className="w-full glow-border bg-primary hover:bg-primary/90">
                      Adicionar ao Carrinho
                    </Button>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-2xl font-bold mb-4">Recursos Principais</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {controller.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Specifications */}
                <div>
                  <h3 className="text-2xl font-bold mb-4">Especificações Técnicas</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Wifi className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <div className="font-semibold">Conectividade</div>
                          <div className="text-sm text-muted-foreground">{controller.specs.connectivity}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Battery className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <div className="font-semibold">Bateria</div>
                          <div className="text-sm text-muted-foreground">{controller.specs.battery}</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Weight className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <div className="font-semibold">Peso</div>
                          <div className="text-sm text-muted-foreground">{controller.specs.weight}</div>
                        </div>
                      </div>

                      <div>
                        <div className="font-semibold mb-2">Compatibilidade</div>
                        <div className="flex flex-wrap gap-2">
                          {controller.specs.compatibility.map((platform, index) => (
                            <span
                              key={index}
                              className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20"
                            >
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
