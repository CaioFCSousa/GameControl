import { motion } from 'framer-motion';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Users, value: '50K+', label: 'Gamers Ativos' },
  { icon: Award, value: '4.9★', label: 'Avaliação Média' },
  { icon: TrendingUp, value: '98%', label: 'Satisfação' },
  { icon: Target, value: '1ms', label: 'Latência' },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Sobre a <span className="glow-text">GameControl</span>
            </h2>

            <p className="text-lg text-muted-foreground">
              Somos apaixonados por gaming e dedicados a fornecer os melhores controles do mercado.
              Desde 2020, já ajudamos milhares de gamers a alcançarem seu máximo potencial.
            </p>

            <p className="text-lg text-muted-foreground">
              Nossa missão é combinar tecnologia de ponta com design ergonômico para criar
              experiências de jogo incomparáveis. Cada controle é testado rigorosamente para
              garantir qualidade e durabilidade.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {stats.slice(0, 2).map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    className="p-4 rounded-xl bg-card/50 border border-border"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Icon className="w-8 h-8 text-primary mb-2" />
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className="group p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <div className="space-y-4">
                    <Icon className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
                    <div className="text-4xl font-bold glow-text">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
