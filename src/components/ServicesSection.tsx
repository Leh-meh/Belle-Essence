import { motion } from "framer-motion";
import { useState } from "react";
import pedicureImg from "@/assets/pedicure.jpg";
import gelImg from "@/assets/gel-rosa.jpg";
import francesinhaImg from "@/assets/fracesinha.jpg";
import alomgamentoImg from "@/assets/alongamento.jpg";

const services = [
  {
    id: 1,
    title: "Esmaltação em Gel",
    description: "Durabilidade de até 3 semanas com brilho intenso",
    price: "A partir de R$ 60",
    image: gelImg,
  },
  {
    id: 2,
    title: "Nail Art",
    description: "Designs exclusivos e personalizados",
    price: "A partir de R$ 80",
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Alongamento em Gel",
    description: "Unhas longas e resistentes",
    price: "A partir de R$ 120",
    image: alomgamentoImg,
  },
  {
    id: 4,
    title: "Francesinha",
    description: "Clássica ou moderna, sempre elegante",
    price: "A partir de R$ 50",
    image: francesinhaImg,
  },
  {
    id: 5,
    title: "Manicure Tradicional",
    description: "Cuidado completo com esmalte comum",
    price: "A partir de R$ 35",
    image: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    title: "Spa dos Pés",
    description: "Pedicure completa com hidratação",
    price: "A partir de R$ 55",
    image: pedicureImg,
  },
];

const ServicesSection = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="servicos" className="py-20 md:py-28 bg-background">
      <div className="container px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Serviços feitos com <span className="text-primary">amor e dedicação</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Oferecemos uma variedade de serviços para deixar suas unhas sempre impecáveis
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                  {service.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>

              {/* Hover overlay */}
              <motion.div
                initial={false}
                animate={{
                  opacity: hoveredId === service.id ? 1 : 0,
                }}
                className="absolute inset-0 bg-primary/5 pointer-events-none"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
