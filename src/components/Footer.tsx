import { motion } from "framer-motion";
import { Heart, Instagram, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Name */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-display font-bold text-background mb-2">
              {siteConfig.businessName}
            </h3>
            <p className="text-background/60 text-sm">
              {siteConfig.tagline}
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-6 text-background/70"
          >
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span className="text-sm">{siteConfig.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{siteConfig.location.city}, {siteConfig.location.state}</span>
            </div>
            <a
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-background transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span className="text-sm">{siteConfig.social.instagram}</span>
            </a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-background/10" />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center"
        >
          <p className="text-background/60 text-sm flex items-center justify-center gap-1 text-center">
  Beleza que começa nos detalhes
  <Heart className="w-4 h-4 text-primary fill-primary" aria-hidden="true" />
  © {new Date().getFullYear()}
</p>

        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
