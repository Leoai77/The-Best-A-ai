import { motion } from 'motion/react';
import { MapPin, Clock, Instagram, Phone, Star, ChevronRight, CheckCircle2 } from 'lucide-react';

function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-159016548215-1b49f7e65c82?auto=format&fit=crop&q=80"
          alt="Açaí Bowl"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 to-purple-900/70" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-yellow-400 text-purple-950 text-sm font-bold tracking-wider uppercase mb-6">
            A Maior Rede de Açaí e Sorvete do Brasil
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            The Best Açaí <br />
            <span className="text-yellow-400">Imirim</span>
          </h1>
          <p className="text-lg md:text-2xl text-purple-100 mb-10 max-w-2xl mx-auto font-light">
            Monte do seu jeito! São dezenas de sabores de açaí, sorvetes e acompanhamentos para você criar a combinação perfeita.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#location"
              className="px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-purple-950 rounded-full font-bold text-lg transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <MapPin className="w-5 h-5" />
              Como Chegar
            </a>
            <a
              href="https://www.instagram.com/thebestacai.imirim/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 rounded-full font-bold text-lg transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Instagram className="w-5 h-5" />
              Siga no Instagram
            </a>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-[50px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.93,197.36,97.7,243.9,82.19,285.5,63.1,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      title: "Self-Service",
      description: "Você no controle! Escolha o tamanho do copo e monte exatamente como quiser, na quantidade que desejar.",
      icon: <Star className="w-8 h-8 text-yellow-500" />
    },
    {
      title: "Variedade Incrível",
      description: "Mais de 12 sabores de açaí, 24 sabores de sorvete e mais de 40 opções de acompanhamentos.",
      icon: <CheckCircle2 className="w-8 h-8 text-yellow-500" />
    },
    {
      title: "Qualidade Premium",
      description: "Ingredientes selecionados e açaí de verdade, com a textura e o sabor que você só encontra aqui.",
      icon: <Star className="w-8 h-8 text-yellow-500" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-purple-950 mb-4">Por que The Best Açaí?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">A experiência de montar o seu açaí do seu jeito, com a melhor qualidade e variedade do mercado.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-purple-50 rounded-3xl p-8 text-center hover:shadow-xl transition-shadow border border-purple-100"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-sm mb-6">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-purple-950 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-159016548215-1b49f7e65c82?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1563805042-7684c8e9e5cb?auto=format&fit=crop&q=80"
  ];

  return (
    <section className="py-20 bg-purple-950 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-extrabold mb-4">Nossos Produtos</h2>
            <p className="text-purple-200 text-lg max-w-xl">Uma explosão de sabores esperando por você. Venha conhecer nossa loja no Imirim.</p>
          </div>
          <a
            href="https://www.instagram.com/thebestacai.imirim/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold transition-colors"
          >
            Ver mais no Instagram <ChevronRight className="w-5 h-5" />
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="aspect-square rounded-2xl overflow-hidden group"
            >
              <img
                src={src}
                alt={`Galeria ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
            <h2 className="text-4xl font-extrabold text-purple-950 mb-6">Venha nos Visitar</h2>
            <p className="text-gray-600 mb-10 text-lg">
              Estamos localizados no coração do Imirim, prontos para te servir o melhor açaí da região. Ambiente climatizado, familiar e super agradável.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Endereço</h3>
                  <p className="text-gray-600">Av. Imirim, 4424 - Vila Nova Cachoeirinha<br />São Paulo - SP, 02464-700</p>
                  <a 
                    href="https://maps.app.goo.gl/umBWtnqVTqWcVZUC7" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-purple-600 font-semibold hover:underline mt-2 inline-block"
                  >
                    Abrir no Google Maps
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Horário de Funcionamento</h3>
                  <p className="text-gray-600">Todos os dias<br />11:00 às 23:00</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Contato / Delivery</h3>
                  <p className="text-gray-600">Peça também pelo iFood ou WhatsApp</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 min-h-[400px] relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.828623547285!2d-46.6534567!3d-23.4925769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef7001d9320e1%3A0x1c1e5b1e1e1e1e1e!2sThe%20Best%20A%C3%A7a%C3%AD%20-%20Imirim!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa The Best Açaí Imirim"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-purple-950 text-purple-200 py-12 border-t border-purple-900">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold text-white mb-2">The Best Açaí</h2>
          <p className="text-sm">Unidade Imirim - São Paulo, SP</p>
        </div>
        
        <div className="flex gap-4">
          <a href="https://www.instagram.com/thebestacai.imirim/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-purple-900 flex items-center justify-center hover:bg-purple-800 transition-colors text-white">
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-purple-900 text-sm text-center md:text-left flex flex-col md:flex-row justify-between">
        <p>&copy; {new Date().getFullYear()} The Best Açaí Imirim. Todos os direitos reservados.</p>
        <p className="mt-2 md:mt-0">Desenvolvido com ❤️</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-yellow-400 selection:text-purple-950">
      <nav className="fixed top-0 w-full z-50 bg-purple-950/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-950 fill-purple-950" />
            </div>
            <span className="text-white font-extrabold text-xl tracking-tight">The Best Açaí</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-purple-100">
            <a href="#location" className="hover:text-white transition-colors">Localização</a>
            <a href="https://www.instagram.com/thebestacai.imirim/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            <a href="#location" className="px-5 py-2.5 bg-yellow-400 text-purple-950 rounded-full font-bold hover:bg-yellow-300 transition-colors">
              Como Chegar
            </a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Features />
        <Gallery />
        <Location />
      </main>

      <Footer />
    </div>
  );
}
