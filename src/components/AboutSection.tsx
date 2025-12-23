import { motion } from "framer-motion";
import { Heart, Award, Sparkles, Clock } from "lucide-react";

const features = [
{
  icon: Heart,
  title: "Paixão e excelência",
  description: "Trabalhos desenvolvidos com paixão, técnica e compromisso com a satisfação de cada cliente.",
},
  {
    icon: Award,
    title: "+5 anos de experiência",
    description: "Profissional certificada com técnicas atualizadas e modernas.",
  },
  {
    icon: Sparkles,
    title: "Produtos de qualidade",
    description: "Trabalhamos apenas com as melhores marcas do mercado.",
  },
  {
    icon: Clock,
    title: "Pontualidade",
    description: "Respeito ao seu tempo com agendamentos organizados.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-secondary/30">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full">
              Sobre nós
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Olá! Somos a <span className="text-primary">Belle Essence</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Há mais de 5 anos realçando a beleza e elevando a autoestima de cada cliente, a Belle Essence nasceu do amor pelo cuidado, pela estética e pelos detalhes. O que começou como paixão se transformou em propósito e profissão.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Acreditamos que cada pessoa é única, por isso nossos atendimentos são totalmente personalizados. Buscamos entender seu estilo, sua essência e suas preferências para criar resultados que valorizem sua beleza natural, seja com um visual clássico e sofisticado ou algo mais moderno e ousado.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Aqui, beleza é experiência, cuidado e confiança. 💖
            </p>

            {/* Decorative line */}
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-6 rounded-2xl shadow-card hover:shadow-glow transition-shadow duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 font-display">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
