import { BarChart3, Zap, ArrowRight, CheckCircle2, Brain, Rocket, Users, Target } from 'lucide-react';
import { useState } from 'react';
import Impressum from './components/Impressum';

function App() {
  const [showImpressum, setShowImpressum] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <header className="space-background text-white relative overflow-hidden min-h-screen">
        {/* Stars */}
        <div className="stars">
          {/* Small stars */}
          <div className="star star-small star-moving" style={{top: '10%', left: '20%', animationDelay: '0s'}}></div>
          <div className="star star-small star-moving-vertical" style={{top: '20%', left: '80%', animationDelay: '1s'}}></div>
          <div className="star star-small star-moving-diagonal" style={{top: '30%', left: '10%', animationDelay: '2s'}}></div>
          <div className="star star-small star-moving" style={{top: '40%', left: '90%', animationDelay: '0.5s'}}></div>
          <div className="star star-small star-moving-vertical" style={{top: '60%', left: '15%', animationDelay: '1.5s'}}></div>
          <div className="star star-small star-moving-diagonal" style={{top: '70%', left: '85%', animationDelay: '2.5s'}}></div>
          <div className="star star-small star-moving" style={{top: '80%', left: '25%', animationDelay: '3s'}}></div>
          <div className="star star-small star-moving-vertical" style={{top: '15%', left: '60%', animationDelay: '0.8s'}}></div>
          <div className="star star-small star-moving-diagonal" style={{top: '45%', left: '40%', animationDelay: '1.8s'}}></div>
          <div className="star star-small star-moving" style={{top: '75%', left: '70%', animationDelay: '2.8s'}}></div>
          
          {/* Medium stars */}
          <div className="star star-medium star-moving-vertical" style={{top: '25%', left: '30%', animationDelay: '0.3s'}}></div>
          <div className="star star-medium star-moving-diagonal" style={{top: '35%', left: '75%', animationDelay: '1.3s'}}></div>
          <div className="star star-medium star-moving" style={{top: '55%', left: '5%', animationDelay: '2.3s'}}></div>
          <div className="star star-medium star-moving-vertical" style={{top: '65%', left: '95%', animationDelay: '0.7s'}}></div>
          <div className="star star-medium star-moving-diagonal" style={{top: '85%', left: '50%', animationDelay: '1.7s'}}></div>
          <div className="star star-medium star-moving" style={{top: '5%', left: '45%', animationDelay: '2.7s'}}></div>
          
          {/* Large stars */}
          <div className="star star-large star-moving-diagonal" style={{top: '18%', left: '65%', animationDelay: '0.2s'}}></div>
          <div className="star star-large star-moving" style={{top: '50%', left: '25%', animationDelay: '1.2s'}}></div>
          <div className="star star-large star-moving-vertical" style={{top: '72%', left: '80%', animationDelay: '2.2s'}}></div>
          <div className="star star-large star-moving-diagonal" style={{top: '8%', left: '35%', animationDelay: '0.9s'}}></div>
        </div>
        
        {/* Nebulas */}
        <div className="nebula" style={{
          top: '10%', 
          left: '10%', 
          width: '300px', 
          height: '200px',
          background: 'radial-gradient(ellipse, rgba(147, 51, 234, 0.3) 0%, rgba(147, 51, 234, 0.1) 40%, transparent 70%)',
          animationDelay: '0s'
        }}></div>
        <div className="nebula" style={{
          top: '60%', 
          right: '10%', 
          width: '250px', 
          height: '180px',
          background: 'radial-gradient(ellipse, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0.05) 40%, transparent 70%)',
          animationDelay: '10s'
        }}></div>
        <div className="nebula" style={{
          bottom: '20%', 
          left: '20%', 
          width: '200px', 
          height: '150px',
          background: 'radial-gradient(ellipse, rgba(236, 72, 153, 0.15) 0%, rgba(236, 72, 153, 0.05) 40%, transparent 70%)',
          animationDelay: '5s'
        }}></div>
        
        {/* Shooting stars */}
        <div className="shooting-star" style={{animationDelay: '2s', animationDuration: '3s'}}></div>
        <div className="shooting-star" style={{animationDelay: '8s', animationDuration: '2.5s'}}></div>
        <div className="shooting-star" style={{animationDelay: '15s', animationDuration: '4s'}}></div>
        
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <BarChart3 className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold">PROZESS PLUS</span>
          </button>
          <div className="hidden md:flex space-x-8 bg-white bg-opacity-10 backdrop-blur-lg rounded-full px-6 py-3 border border-white border-opacity-20">
            <a href="#services" className="hover:text-purple-300 transition">Leistungen</a>
            <a href="#benefits" className="hover:text-purple-300 transition">Vorteile</a>
            <a href="#about" className="hover:text-purple-300 transition">Über mich</a>
            <a href="#about" className="hover:text-purple-300 transition">Über mich</a>
            <a href="#contact" className="hover:text-purple-300 transition">Kontakt</a>
            <button 
              onClick={() => setShowImpressum(true)}
              className="hover:text-purple-300 transition"
            >
              Impressum
            </button>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <h1 className="text-6xl md:text-8xl font-bold mb-4 text-space-modern">
                PROZESS PLUS
              </h1>
              <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-space-subtitle">
                Ihr Partner für smarte Abläufe
              </h2>
            </div>
            
            {/* YouTube Video Section */}
            <div className="mb-12">
              <div className="max-w-4xl mx-auto">
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                  <div style={{padding: '56.25% 0 0 0', position: 'relative'}}>
                    <iframe 
                      src="https://player.vimeo.com/video/1114927695?badge=0&autopause=0&player_id=0&app_id=58479" 
                      frameBorder="0" 
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                      referrerPolicy="strict-origin-when-cross-origin" 
                      style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}} 
                      title="ProzessPlus-Final"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glass-card-space rounded-3xl p-8 mb-12 transition-all duration-300">
              <p className="text-2xl md:text-3xl font-bold text-white mb-4 text-space-modern">
                Weniger Aufwand - mehr Produktivität
              </p>
              <p className="text-lg md:text-xl text-space-subtitle">
                Revolutionieren Sie Ihre Geschäftsprozesse durch KI-gestützte Automatisierung und erreichen Sie neue Höhen der Effizienz
              </p>
            </div>
            <div className="flex justify-center">
              <a href="https://calendly.com/bertrand-mafukua93/prozess-check-ki-beratung" target="_blank" rel="noopener noreferrer" className="btn-space-modern px-10 py-5 rounded-full text-xl font-semibold transition-all duration-300 inline-flex items-center justify-center">
                Jetzt unverbindliches Erstgespräch buchen
                <Users className="ml-3 w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&q=80')] opacity-3 bg-cover bg-center"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-purple-400 rounded-full animate-bounce-slow opacity-60"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-blue-400 rounded-full animate-float opacity-40"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-indigo-300 rounded-full animate-pulse-glow opacity-50"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-violet-400 rounded-full animate-bounce-slow opacity-70"></div>
        
        {/* Rotating Rings */}
        <div className="absolute top-1/4 right-10 w-32 h-32 border-2 border-purple-400 rounded-full animate-rotate-slow opacity-20"></div>
        <div className="absolute bottom-1/4 left-20 w-24 h-24 border border-blue-400 rounded-full animate-rotate-slow opacity-30" style={{animationDirection: 'reverse'}}></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-indigo-900 animate-float">
            Intelligente Lösungen für Ihren Erfolg
          </h2>
          <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="KI-Prozessanalyse - Künstliche Intelligenz analysiert Geschäftsprozesse" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent"></div>
              </div>
              <Brain className="w-16 h-16 text-indigo-900 mb-6 animate-pulse-glow" />
              <h3 className="text-2xl font-semibold mb-4 text-indigo-900">KI-Prozessanalyse</h3>
              <p className="text-gray-600 text-lg">Mit künstlicher Intelligenz Schwachstellen in Abläufen aufdecken und echte Verbesserungen sichtbar machen.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Smart Automation - Roboter und Automatisierung in modernen Büros" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent"></div>
              </div>
              <Zap className="w-16 h-16 text-indigo-900 mb-6 animate-bounce-slow" />
              <h3 className="text-2xl font-semibold mb-4 text-indigo-900">Smart Automation</h3>
              <p className="text-gray-600 text-lg">Wiederkehrende Aufgaben automatisch erledigen lassen – damit Ihr Team mehr Zeit für wichtige Projekte hat.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Prozessoptimierung - Datenanalyse und Geschäftsprozesse optimieren" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent"></div>
              </div>
              <Target className="w-16 h-16 text-indigo-900 mb-6 animate-float" />
              <h3 className="text-2xl font-semibold mb-4 text-indigo-900">Prozessoptimierung</h3>
              <p className="text-gray-600 text-lg">Abläufe vereinfachen, Kosten senken und Entscheidungen datenbasiert treffen.</p>
            </div>
          </div>
          <div className="flex justify-center mt-16">
            <a href="https://calendly.com/bertrand-mafukua93/prozess-check-ki-beratung" target="_blank" rel="noopener noreferrer" className="bg-indigo-900 text-white px-10 py-5 rounded-full text-xl font-semibold hover:bg-indigo-800 transition inline-flex items-center justify-center neon-glow hover:scale-110 transform animate-pulse-glow">
              Jetzt unverbindliches Erstgespräch buchen
              <Users className="ml-3 w-6 h-6 animate-bounce-slow" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-white to-purple-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 left-1/4 w-32 h-32 border-2 border-purple-200 rounded-full animate-rotate-slow opacity-30"></div>
        <div className="absolute bottom-20 right-1/4 w-24 h-24 bg-indigo-100 rounded-full animate-pulse-glow opacity-40"></div>
        
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-indigo-900 animate-float">
            Über Bertrand Mafukua
          </h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Aufgrund seines frühen Interesses an Technik und strukturierten Abläufen entwickelte Bertrand Mafukua schon während seiner Schulzeit eine besondere Faszination für Prozesse und deren Optimierung.
                  </p>
                  <p>
                    Nach dem technischen Abitur in Belgien absolvierte er eine schulische Ausbildung im Bereich Maschinenbau und Zerspanung. Hier legte er die ersten Grundsteine in der Arbeitsvorbereitung, indem er sich intensiv mit der Vorausplanung von Arbeitsschritten, der richtigen Reihenfolge von Prozessen und der Optimierung von Abläufen beschäftigte.
                  </p>
                  <p>
                    Sein anschließendes Maschinenbaustudium ermöglichte ihm, sein technisches Wissen zu vertiefen, sein logisches Denken zu schärfen und sich in unterschiedliche komplexe Themengebiete einzuarbeiten. Durch seine praktische Erfahrung in verschiedenen Fertigungsbetrieben – insbesondere in Linienproduktionen – erlangte er ein tiefes Verständnis dafür, wie jeder einzelne Prozess nahtlos ineinandergreifen muss, um einen reibungslosen Produktionsfluss zu gewährleisten.
                  </p>
                  <p>
                    Mit dieser Expertise und einer ausgeprägten Fähigkeit, sich schnell in neue Themengebiete einzuarbeiten, entdeckte Bertrand Mafukua seine Leidenschaft für Automatisierung und den Einsatz von KI-Agenten.
                  </p>
                  <p className="font-semibold text-indigo-900">
                    Heute ist er Inhaber und Geschäftsführer von Prozess Plus und unterstützt Unternehmen dabei, Prozesse effizienter zu gestalten, Automatisierungspotenziale zu erkennen und innovative KI-Lösungen erfolgreich zu integrieren.
                  </p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative">
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl neon-glow">
                    <img 
                      src="/public/IMG_0357.JPG" 
                      alt="Bertrand Mafukua - Experte für Prozessoptimierung und KI-Automatisierung" 
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-16">
            <a href="https://calendly.com/bertrand-mafukua93/prozess-check-ki-beratung" target="_blank" rel="noopener noreferrer" className="bg-indigo-900 text-white px-10 py-5 rounded-full text-xl font-semibold hover:bg-indigo-800 transition inline-flex items-center justify-center neon-glow hover:scale-110 transform animate-pulse-glow">
              Jetzt unverbindliches Erstgespräch buchen
              <Users className="ml-3 w-6 h-6 animate-bounce-slow" />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-gradient-to-br from-indigo-50 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-1/4 right-10 w-40 h-40 bg-purple-100 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-1/4 left-10 w-56 h-56 border border-indigo-200 rounded-full animate-rotate-slow opacity-25"></div>
        
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-indigo-900 animate-float">Ihr Mehrwert</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Kosten senken */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Kosten senken durch Automatisierung - Finanzanalyse und Kosteneinsparung" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent"></div>
              </div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <CheckCircle2 className="w-6 h-6 text-green-600 animate-pulse-glow" />
                </div>
                <h3 className="text-2xl font-semibold text-indigo-900">Kosten senken</h3>
              </div>
              <p className="text-gray-600 text-lg">Durch gezielte Automatisierung reduzieren Sie unnötige Aufwände und steigern die Effizienz.</p>
            </div>

            {/* Mitarbeiter entlasten */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Mitarbeiter entlasten - Glückliche Teammitglieder bei der Arbeit" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
              </div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-blue-600 animate-bounce-slow" />
                </div>
                <h3 className="text-2xl font-semibold text-indigo-900">Mitarbeiter entlasten</h3>
              </div>
              <p className="text-gray-600 text-lg">Routinearbeiten werden übernommen – Ihr Team gewinnt Zeit für Aufgaben mit echtem Mehrwert.</p>
            </div>

            {/* Produktivität steigern */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Produktivität steigern - Datenanalyse und Performance-Steigerung" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent"></div>
              </div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <Rocket className="w-6 h-6 text-purple-600 animate-float" />
                </div>
                <h3 className="text-2xl font-semibold text-indigo-900">Produktivität steigern</h3>
              </div>
              <p className="text-gray-600 text-lg">Prozesse laufen schneller, transparenter und mit weniger Reibungsverlusten.</p>
            </div>

            {/* Fehler vermeiden */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Fehler vermeiden - Qualitätskontrolle und Präzision" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 to-transparent"></div>
              </div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-red-600 animate-pulse-glow" />
                </div>
                <h3 className="text-2xl font-semibold text-indigo-900">Fehler vermeiden</h3>
              </div>
              <p className="text-gray-600 text-lg">Standardisierte Abläufe reduzieren Risiken und erhöhen die Qualität Ihrer Ergebnisse.</p>
            </div>

            {/* Wachstum ermöglichen */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Wachstum ermöglichen - Geschäftswachstum und Skalierung" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent"></div>
              </div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
                  <BarChart3 className="w-6 h-6 text-emerald-600 animate-bounce-slow" />
                </div>
                <h3 className="text-2xl font-semibold text-indigo-900">Wachstum ermöglichen</h3>
              </div>
              <p className="text-gray-600 text-lg">Skalierbare Prozesse schaffen die Grundlage für nachhaltiges Unternehmenswachstum.</p>
            </div>

            {/* Wettbewerbsvorteil sichern */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-4 hover:scale-105 glass-effect border border-purple-100 neon-glow group">
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Wettbewerbsvorteil sichern - Innovation und strategische Vorteile" 
                  className="w-full h-48 object-cover group-hover:scale-110 transition transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent"></div>
              </div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                  <Zap className="w-6 h-6 text-indigo-600 animate-float" />
                </div>
                <h3 className="text-2xl font-semibold text-indigo-900">Wettbewerbsvorteil sichern</h3>
              </div>
              <p className="text-gray-600 text-lg">Mit datenbasierten Entscheidungen und innovativen Ansätzen bleiben Sie einen Schritt voraus.</p>
            </div>
          </div>
          <div className="flex justify-center mt-16">
            <a href="https://calendly.com/bertrand-mafukua93/prozess-check-ki-beratung" target="_blank" rel="noopener noreferrer" className="bg-indigo-900 text-white px-10 py-5 rounded-full text-xl font-semibold hover:bg-indigo-800 transition inline-flex items-center justify-center neon-glow hover:scale-110 transform animate-pulse-glow">
              Jetzt unverbindliches Erstgespräch buchen
              <Users className="ml-3 w-6 h-6 animate-bounce-slow" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-indigo-900 to-purple-900 text-white">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Bereit für den nächsten Schritt?</h2>
            <p className="text-xl mb-12 text-purple-100">
              Lassen Sie uns gemeinsam Ihre Prozesse revolutionieren und Ihr Unternehmen auf die nächste Stufe bringen.
            </p>
            <a href="https://calendly.com/bertrand-mafukua93/prozess-check-ki-beratung" target="_blank" rel="noopener noreferrer" className="bg-white text-indigo-900 px-12 py-6 rounded-full text-xl font-semibold hover:bg-purple-50 transition inline-flex items-center neon-glow hover:scale-110 transform animate-pulse-glow">
              Jetzt unverbindliches Erstgespräch buchen
              <Users className="ml-3 w-6 h-6 animate-bounce-slow" />
            </a>
          </div>
        </div>
      </section>

      {/* Impressum Modal */}
      {showImpressum && <Impressum onClose={() => setShowImpressum(false)} />}
    </div>
  );
}

export default App;