import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Nova Geração de Controles</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Domine Seus
              <br />
              <span className="glow-text">Jogos Favoritos</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-lg">
              Experimente a próxima geração de controle de jogos com tecnologia de ponta,
              design ergonômico e precisão incomparável.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="glow-border bg-primary hover:bg-primary/90 group">
                Explorar Modelos
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="neon-border">
                Ver Especificações
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { value: '40H+', label: 'Bateria' },
                { value: '4.9★', label: 'Avaliação' },
                { value: '50K+', label: 'Gamers' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="space-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Controller Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.div
              className="text-[20rem] leading-none text-center animate-float"
              animate={{
                rotateZ: [-5, 5, -5],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              🎮
            </motion.div>
            
            {/* Glow effects */}
            <div className="absolute inset-0 glow-bg blur-3xl -z-10 animate-pulse-glow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
