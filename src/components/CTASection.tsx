import { motion } from 'framer-motion';
import { ArrowRight, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CTASection = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          className="relative rounded-3xl overflow-hidden p-12 md:p-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Background with glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 glow-bg" />
          <div className="absolute inset-0 neon-border" />

          <div className="relative z-10 text-center space-y-6 max-w-3xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <Gift className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold">Oferta Especial</span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Pronto Para <span className="glow-text">Revolucionar</span> Seu Gameplay?
            </h2>

            <p className="text-xl text-muted-foreground">
              Ganhe 20% de desconto na sua primeira compra + frete grátis para todo o Brasil
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                className="glow-border bg-primary hover:bg-primary/90 group text-lg px-8"
              >
                Comprar Agora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="neon-border text-lg px-8"
              >
                Falar com Vendedor
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-primary text-xl">✓</span>
                <span>Garantia de 2 anos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-xl">✓</span>
                <span>Frete grátis</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-xl">✓</span>
                <span>Troca em 30 dias</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
