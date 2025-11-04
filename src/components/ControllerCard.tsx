import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import { Controller } from '@/types/controller';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ControllerCardProps {
  controller: Controller;
  onSelect: (controller: Controller) => void;
  onDetailsClick: (controller: Controller) => void;
}

export const ControllerCard = ({ controller, onSelect, onDetailsClick }: ControllerCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card 
        className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
        onClick={() => onSelect(controller)}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 glow-bg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative p-6 space-y-4">
          {/* Controller Icon */}
          <div className="text-center">
            <motion.div
              className="text-8xl inline-block"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              {controller.image}
            </motion.div>
          </div>

          {/* Brand Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {controller.brand}
            </span>
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-semibold">{controller.rating}</span>
              <span className="text-muted-foreground">({controller.reviews})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
            {controller.name}
          </h3>

          {/* Features */}
          <ul className="space-y-2 text-sm text-muted-foreground">
            {controller.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▸</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Price & Actions */}
          <div className="pt-4 border-t border-border space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-muted-foreground">A partir de</div>
                <div className="text-3xl font-bold text-primary">
                  ${controller.price}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                className="flex-1 glow-border bg-primary/10 hover:bg-primary/20"
                onClick={(e) => {
                  e.stopPropagation();
                  onDetailsClick(controller);
                }}
              >
                Ver Detalhes
              </Button>
              <Button 
                size="icon"
                className="neon-border"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
