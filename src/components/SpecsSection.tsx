import { motion } from 'framer-motion';
import { Zap, Shield, Radio, Battery } from 'lucide-react';

const specs = [
  {
    icon: Zap,
    title: 'Ultra Responsivo',
    description: 'Latência mínima de 1ms para reação instantânea em jogos competitivos',
    color: 'text-yellow-500',
  },
  {
    icon: Shield,
    title: 'Construção Premium',
    description: 'Materiais de alta qualidade com garantia de 2 anos contra defeitos',
    color: 'text-blue-500',
  },
  {
    icon: Radio,
    title: 'Conectividade Avançada',
    description: 'Wireless 2.4GHz + Bluetooth 5.2 para máxima compatibilidade',
    color: 'text-green-500',
  },
  {
    icon: Battery,
    title: 'Bateria Duradoura',
    description: 'Até 40 horas de jogo contínuo com uma única carga',
    color: 'text-red-500',
  },
];

export const SpecsSection = () => {
  return (
    <section id="specs" className="py-20 relative">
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
            Especificações <span className="glow-text">Técnicas</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tecnologia de ponta para a melhor experiência de jogo
          </p>
        </motion.div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.title}
                className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 glow-bg opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500" />

                <div className="relative space-y-4">
                  <div className={`inline-flex p-3 rounded-xl bg-primary/10 ${spec.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {spec.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {spec.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
