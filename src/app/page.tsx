'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Play, Video, Send, Gamepad2, Zap, Clock, CheckCircle, ArrowRight, Copy, ExternalLink, MessageCircle, TrendingUp, Users, Star, Shield } from 'lucide-react'

// Services data
const services = [
  {
    id: 'youtube-short',
    title: 'Short de YouTube',
    description: 'Tu proyecto visto por miles en formato corto y viral.',
    price: 5,
    icon: <Video className="w-6 h-6" />,
    features: ['60 segundos de contenido', 'Formato vertical', 'Alcance orgánico'],
    color: 'from-red-500 to-red-600',
    bgGlow: 'rgba(239, 68, 68, 0.2)',
  },
  {
    id: 'youtube-long',
    title: 'Video de YouTube',
    description: 'Review o gameplay completo de tu proyecto.',
    price: 15,
    icon: <Play className="w-6 h-6" />,
    features: ['+18 minutos de contenido', 'Review o gameplay', 'Link en descripción'],
    color: 'from-red-600 to-red-700',
    bgGlow: 'rgba(239, 68, 68, 0.3)',
    popular: true,
  },
  {
    id: 'telegram-post',
    title: 'Post en Telegram',
    description: 'Promoción directa a mi comunidad de Telegram.',
    price: 8,
    icon: <Send className="w-6 h-6" />,
    features: ['Canal + Grupo', 'Mensaje personalizado', 'Link directo'],
    color: 'from-blue-500 to-blue-600',
    bgGlow: 'rgba(59, 130, 246, 0.2)',
  },
  {
    id: 'miniapp-banner',
    title: 'Banner en MiniApp',
    description: 'Visibilidad en mi aplicación de Sunflower Land.',
    price: 10,
    icon: <Gamepad2 className="w-6 h-6" />,
    features: ['1 semana de exposición', 'Miles de usuarios', 'Auto-publicado'],
    color: 'from-green-500 to-green-600',
    bgGlow: 'rgba(34, 197, 94, 0.2)',
  },
]

const steps = [
  {
    number: '01',
    title: 'Elige tu plan',
    description: 'Selecciona el servicio que mejor se adapte a tu proyecto y presupuesto.',
  },
  {
    number: '02',
    title: 'Paga en crypto',
    description: 'Envía el pago en MATIC, USDT o USDC a la wallet que te mostraré. Solo crypto, sin complicaciones.',
  },
  {
    number: '03',
    title: 'Publicamos',
    description: 'Una vez confirmado el pago, publicamos tu contenido y te notificamos. ¡Listo!',
  },
]

const faqs = [
  {
    q: '¿Cómo sé que mi pago fue recibido?',
    a: 'Una vez que envíes el pago, debes copiar el TX hash (confirmación de transacción) e ingresarlo en el sistema. Te notificaremos por email y Telegram cuando esté confirmado.',
  },
  {
    q: '¿Cuánto tiempo tarda en publicarse?',
    a: 'Generalmente publicamos dentro de las 24-48 horas después de confirmar el pago. Para servicios de YouTube puede tomar hasta 72 horas.',
  },
  {
    q: '¿Puedo elegir el contenido del video/post?',
    a: '¡Sí! Al hacer tu pedido puedes darnosguidelines sobre qué quieres que digamos o mostremos de tu proyecto.',
  },
  {
    q: '¿Qué pasa si no me satisfacen los resultados?',
    a: 'Una vez publicado, no hay reembolso. Pero siempre striveamos por hacer nuestro mejor trabajo y darte visibilidad real.',
  },
  {
    q: '¿Aceptan otros cryptos además de MATIC?',
    a: 'Por ahora aceptamos MATIC (Polygon), USDT y USDC en la red Polygon. Pronto añadiremos más opciones.',
  },
]

// Stats fake para social proof
const stats = [
  { value: '4K+', label: 'Suscriptores YouTube', icon: <Users className="w-4 h-4" /> },
  { value: '2K+', label: 'Comunidad Telegram', icon: <MessageCircle className="w-4 h-4" /> },
  { value: '100+', label: 'Proyectos promocionados', icon: <TrendingUp className="w-4 h-4" /> },
  { value: '4.9', label: 'Rating promedio', icon: <Star className="w-4 h-4" /> },
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [selectedService, setSelectedService] = useState<string | null>(null)

  const scrollToOrder = () => {
    document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-gray-300">Abierto a nuevos proyectos</span>
          </motion.div>

          {/* Avatar placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl glow-purple">
              <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <span className="text-5xl font-bold text-white">JM</span>
              </div>
            </div>
          </motion.div>

          {/* Name & Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            <span className="text-white">Hola, soy </span>
            <span className="gradient-text">JuanMa</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 mb-6 max-w-2xl mx-auto"
          >
            Creador de contenido crypto y gaming Web3
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-purple-400 font-medium mb-12"
          >
            "Jugamos, nos divertimos y facturamos — así en ese orden"
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 mb-12"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                <span className="text-purple-400">{stat.icon}</span>
                <span className="font-bold text-white">{stat.value}</span>
                <span className="text-gray-400 text-sm">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={scrollToOrder}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center justify-center gap-2"
            >
              Quiero promocionarme
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="https://t.me/OMF_CAT"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 glass rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Hablar conmigo
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-gray-500 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Sobre <span className="gradient-text">mí</span>
            </h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                Soy JuanMa, un creador de contenido enfocado en el ecosistema crypto y los juegos Web3. 
                Mi misión es simple: <span className="text-purple-400 font-medium">hacer que proyectos increíbles lleguen a más personas</span> 
                mientras construyo una comunidad de gamers y inversores que saben divertirse.
              </p>
              <p>
                En mi canal de YouTube juego, hago review y promuevo proyectos de gaming blockchain, 
                NFTs y todo lo relacionado con ganar dinero en Web3 de forma divertida. 
                Mi comunidad en Telegram es activa, comprometida y siempre lista para descubrir lo nuevo.
              </p>
              <p>
                Si tienes un proyecto crypto o un juego Web3 y quieres llegar a una audiencia real, 
                estas en el lugar correcto.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Servicios de <span className="gradient-text">promoción</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Elige el formato que mejor se adapte a tu proyecto. Todos incluyen atención personalizada y publicación profesional.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative group cursor-pointer ${service.popular ? 'lg:scale-105' : ''}`}
                onClick={() => setSelectedService(service.id)}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-sm font-bold z-10">
                    ⭐ Más popular
                  </div>
                )}
                <div className="relative h-full glass rounded-2xl p-6 transition-all hover:scale-[1.02] hover:shadow-2xl overflow-hidden">
                  {/* Glow effect */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at center, ${service.bgGlow}, transparent 70%)` }}
                  />
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 text-white`}>
                      {service.icon}
                    </div>
                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                    {/* Price */}
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-4xl font-bold text-white">${service.price}</span>
                      <span className="text-gray-500">USD</span>
                    </div>
                    {/* Features */}
                    <ul className="space-y-2">
                      {service.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {/* CTA */}
                    <button className="w-full mt-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all flex items-center justify-center gap-2 group">
                      Seleccionar
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              ¿Cómo <span className="gradient-text">funciona</span>?
            </h2>
            <p className="text-gray-400 text-lg">Simple, rápido y sin complicaciones.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent" />
                )}
                {/* Number */}
                <div className="w-24 h-24 mx-auto rounded-2xl glass flex items-center justify-center mb-4 relative">
                  <span className="text-4xl font-bold gradient-text">{step.number}</span>
                </div>
                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 relative">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Preguntas</span> frecuentes
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="font-medium text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-purple-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-400">{faq.a}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-cyan-500/20" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                ¿No encuentras lo que buscas?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                ¿Tienes algo más personalizado en mente? Escríbeme por Telegram con tu oferta o idea y te atenderé de manera individual.
              </p>
              <a
                href="https://t.me/OMF_CAT"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-lg hover:scale-105 transition-all hover:shadow-2xl hover:shadow-purple-500/25"
              >
                <MessageCircle className="w-6 h-6" />
                t.me/OMF_CAT
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} JuanMa Crypto — Todos los derechos reservados
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Powered by crypto. Hecho con 💜 desde Web3.
          </p>
        </div>
      </footer>
    </div>
  )
}

