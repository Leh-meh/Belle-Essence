import { motion } from "framer-motion";
import { Clock, Calendar } from "lucide-react";

const schedule = [
  { day: "Segunda-feira", hours: "09:00 - 19:00", available: true },
  { day: "Terça-feira", hours: "09:00 - 19:00", available: true },
  { day: "Quarta-feira", hours: "09:00 - 19:00", available: true },
  { day: "Quinta-feira", hours: "09:00 - 19:00", available: true },
  { day: "Sexta-feira", hours: "09:00 - 19:00", available: true },
  { day: "Sábado", hours: "09:00 - 16:00", available: true },
  { day: "Domingo", hours: "Fechado", available: false },
];

const ScheduleSection = () => {
  return (
    <section id="horarios" className="py-20 md:py-28 bg-secondary/30">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full">
              <Calendar className="w-4 h-4 inline mr-2" />
              Horários
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Horários de <span className="text-primary">Funcionamento</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Agende seu horário de acordo com sua disponibilidade
            </p>
          </motion.div>

          {/* Schedule Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-3xl shadow-card overflow-hidden"
          >
            <div className="p-6 md:p-8 bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    Atendimento com agendamento
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Agende pelo WhatsApp para garantir seu horário
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-border">
              {schedule.map((item, index) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`flex items-center justify-between p-4 md:p-6 hover:bg-secondary/50 transition-colors ${
                    !item.available ? "opacity-60" : ""
                  }`}
                >
                  <span className="font-medium text-foreground">{item.day}</span>
                  <span
                    className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                      item.available
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.hours}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
