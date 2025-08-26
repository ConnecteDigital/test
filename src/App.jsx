import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Shield, 
  Clock, 
  CheckCircle, 
  Star, 
  Award, 
  Users, 
  Wrench, 
  AlertTriangle,
  Menu,
  X,
  MessageCircle,
  FileText,
  Building,
  Zap,
  Heart,
  TrendingUp
} from 'lucide-react'
import './App.css'

// Import images
import heroPmocImg from './assets/hero-pmoc.jpg'
import aboutEngineerImg from './assets/about-engineer.jpg'
import pmocEquipmentImg from './assets/pmoc-equipment.jpg'
import maintenanceServiceImg from './assets/maintenance-service.jpg'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    // Form submission logic would go here
    alert('Formulário enviado com sucesso! Entraremos em contato em breve.')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-xl font-bold text-blue-900">
                Freitas Engenharia
              </div>
              <div className="hidden sm:block text-sm text-gray-600 ml-2">
                Soluções em Engenharia Mecânica
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-blue-900 transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection('servicos')} className="text-gray-700 hover:text-blue-900 transition-colors">
                Serviços
              </button>
              <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-blue-900 transition-colors">
                Sobre
              </button>
              <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-blue-900 transition-colors">
                Contato
              </button>
            </nav>

            {/* Contact Info & CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center text-blue-900">
                <Phone className="h-4 w-4 mr-2" />
                <span className="font-medium">(21) 97105-0461</span>
              </div>
              <Button onClick={() => scrollToSection('contato')} className="bg-blue-900 hover:bg-blue-800">
                {isMobile ? 'Emergência' : 'Solicitar PMOC'}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-900"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button
                  onClick={() => scrollToSection('inicio')}
                  className="block px-3 py-2 text-gray-700 hover:text-blue-900 w-full text-left"
                >
                  Início
                </button>
                <button
                  onClick={() => {
                    window.open('tel:+5521971050461', '_self')
                    setIsMobileMenuOpen(false)
                  }}
                  className="block px-3 py-2 text-red-600 font-semibold w-full text-left bg-red-50 rounded"
                >
                  🚨 Emergência 24h
                </button>
                <button
                  onClick={() => scrollToSection('servicos')}
                  className="block px-3 py-2 text-gray-700 hover:text-blue-900 w-full text-left"
                >
                  Serviços
                </button>
                <button
                  onClick={() => scrollToSection('contato')}
                  className="block px-3 py-2 text-gray-700 hover:text-blue-900 w-full text-left"
                >
                  Contato
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-16 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Hero Text */}
            <div className="space-y-6">
              {isMobile ? (
                // Mobile Hero - Emergency Focus
                <>
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-red-600 mb-2">
                      Ar Condicionado Quebrou?
                    </h1>
                    <h2 className="text-xl font-semibold text-blue-900 mb-4">
                      Atendimento Emergencial 24h
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Técnicos especializados prontos para resolver seu problema de ar condicionado agora mesmo.
                    </p>
                  </div>
                  
                  <div className="flex flex-col space-y-3">
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700 text-white animate-pulse"
                      onClick={() => window.open('tel:+5521971050461', '_self')}
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Ligar Agora - (21) 97105-0461
                    </Button>
                    <Button 
                      size="lg" 
                      className="bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => window.open('https://wa.me/5521971050461', '_blank')}
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      WhatsApp
                    </Button>
                  </div>
                </>
              ) : (
                // Desktop Hero - PMOC Focus
                <>
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
                      PMOC Completo no Rio de Janeiro
                    </h1>
                    <h2 className="text-xl text-green-600 font-semibold mb-4">
                      Evite Multas de até R$ 1.500.000,00
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                      Documentação assinada por engenheiro mecânico credenciado CREA-RJ. 
                      Garantimos a conformidade legal do seu empreendimento.
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 mb-6">
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      <CheckCircle className="mr-1 h-4 w-4" />
                      Lei Federal 13.589
                    </Badge>
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                      <Shield className="mr-1 h-4 w-4" />
                      Engenheiro CREA-RJ
                    </Badge>
                    <Badge variant="outline" className="text-orange-600 border-orange-600">
                      <AlertTriangle className="mr-1 h-4 w-4" />
                      Evite Multas Pesadas
                    </Badge>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      size="lg" 
                      className="bg-blue-900 hover:bg-blue-800"
                      onClick={() => scrollToSection('contato')}
                    >
                      Solicitar PMOC Agora
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline"
                      onClick={() => window.open('tel:+5521971050461', '_self')}
                    >
                      <Phone className="mr-2 h-4 w-4" />
                      (21) 97105-0461
                    </Button>
                  </div>
                </>
              )}
            </div>

            {/* Hero Image */}
            <div className="relative">
              <img 
                src={heroPmocImg} 
                alt="Engenheiro realizando PMOC" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-4 -right-4 bg-blue-900 text-white p-4 rounded-lg shadow-lg">
                <div className="text-sm font-semibold">CREA-RJ</div>
                <div className="text-xs">Nº 2021106111</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Soluções completas em engenharia mecânica com foco em conformidade e qualidade
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* PMOC Service - Featured */}
            <Card className="border-2 border-blue-900 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-orange-500 text-white px-3 py-1 text-xs font-bold">
                DESTAQUE
              </div>
              <CardHeader>
                <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-blue-900">PMOC</CardTitle>
                <CardDescription>
                  Plano de Manutenção, Operação e Controle conforme Lei Federal 13.589
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Documentação completa
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Engenheiro CREA-RJ
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Evita multas pesadas
                  </li>
                </ul>
                <Button className="w-full bg-blue-900 hover:bg-blue-800">
                  Solicitar PMOC
                </Button>
              </CardContent>
            </Card>

            {/* Residential Maintenance */}
            <Card className={`${isMobile ? 'border-2 border-red-600' : ''}`}>
              <CardHeader>
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="h-6 w-6 text-white" />
                </div>
                <CardTitle className={isMobile ? 'text-red-600' : 'text-blue-900'}>
                  Manutenção Residencial
                </CardTitle>
                <CardDescription>
                  Instalação, manutenção e reparo de ar condicionado residencial
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Atendimento 24h
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Técnicos especializados
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Garantia de serviço
                  </li>
                </ul>
                <Button 
                  className={`w-full ${isMobile ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
                  onClick={() => window.open('tel:+5521971050461', '_self')}
                >
                  {isMobile ? 'Emergência' : 'Solicitar Serviço'}
                </Button>
              </CardContent>
            </Card>

            {/* Industrial Maintenance */}
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Building className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-blue-900">Manutenção Industrial</CardTitle>
                <CardDescription>
                  Sistemas de climatização para indústrias e grandes empreendimentos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Sistemas complexos
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Manutenção preventiva
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Contratos de manutenção
                  </li>
                </ul>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Solicitar Orçamento
                </Button>
              </CardContent>
            </Card>

            {/* Technical Reports */}
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-blue-900">Laudos Técnicos</CardTitle>
                <CardDescription>
                  NR11, NR12, NR13 e outros laudos conforme normas vigentes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Conformidade legal
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Engenheiro responsável
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Documentação completa
                  </li>
                </ul>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Solicitar Laudo
                </Button>
              </CardContent>
            </Card>

            {/* Playground Inspection */}
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-blue-900">Inspeção de Playground</CardTitle>
                <CardDescription>
                  Laudos de segurança para playgrounds conforme normas ABNT
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Segurança infantil
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Normas ABNT
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Relatório detalhado
                  </li>
                </ul>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Solicitar Inspeção
                </Button>
              </CardContent>
            </Card>

            {/* Mechanical Projects */}
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-blue-900">Projetos Mecânicos</CardTitle>
                <CardDescription>
                  Desenvolvimento de projetos de engenharia mecânica personalizados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Projetos customizados
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Análise técnica
                  </li>
                  <li className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Acompanhamento
                  </li>
                </ul>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  Solicitar Projeto
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* PMOC Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Por que o PMOC é Obrigatório?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Entenda os benefícios e a importância da conformidade legal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-blue-900">Prevenção de Doenças</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Elimina a Legionella Pneumophila e outras bactérias nocivas, 
                  prevenindo doenças respiratórias graves.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-blue-900">Conformidade Legal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Atendimento à Lei Federal 13.589/2018, evitando multas 
                  que podem chegar a R$ 1.500.000,00.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-blue-900">Economia de Energia</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Sistemas bem mantidos consomem até 30% menos energia, 
                  resultando em economia significativa.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-blue-900">Vida Útil dos Equipamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Manutenção adequada aumenta a vida útil dos equipamentos 
                  em até 50%, reduzindo custos de reposição.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-blue-900">Produtividade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Ambiente climatizado adequadamente aumenta a produtividade 
                  em até 15% e reduz o absenteísmo.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-blue-900">Valorização do Imóvel</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Imóveis com PMOC em dia têm maior valor de mercado 
                  e são mais atrativos para locatários.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">
                Sobre a Freitas Engenharia
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A Freitas Engenharia é uma empresa especializada em soluções de engenharia mecânica, 
                com foco em refrigeração, PMOC e conformidade legal. Oferecemos serviços de alta 
                qualidade com base nas normas técnicas e leis vigentes.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Award className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Engenheiro Credenciado</h4>
                    <p className="text-gray-600">
                      Eng. Ramon de Freitas - CREA-RJ Nº 2021106111
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Clock className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Experiência Comprovada</h4>
                    <p className="text-gray-600">
                      Anos de experiência em PMOC e manutenção de sistemas de climatização
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Shield className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Conformidade Legal</h4>
                    <p className="text-gray-600">
                      Documentação completa conforme normas técnicas e legislação vigente
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Button 
                  size="lg" 
                  className="bg-blue-900 hover:bg-blue-800"
                  onClick={() => scrollToSection('contato')}
                >
                  Entre em Contato
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={aboutEngineerImg} 
                alt="Eng. Ramon de Freitas" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-lg shadow-lg border">
                <div className="text-sm font-semibold text-blue-900">Eng. Ramon de Freitas</div>
                <div className="text-xs text-gray-600">CREA-RJ Nº 2021106111</div>
                <div className="text-xs text-gray-600">Engenharia Mecânica</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              O que Nossos Clientes Dizem
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Depoimentos de clientes satisfeitos com nossos serviços
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Excelente serviço de PMOC. Documentação completa e entregue no prazo. 
                  Recomendo para todos os síndicos."
                </p>
                <div>
                  <h4 className="font-semibold text-blue-900">Carlos Silva</h4>
                  <span className="text-sm text-gray-500">Síndico - Edifício Copacabana</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Atendimento emergencial rápido e eficiente. Resolveram o problema 
                  do ar condicionado no mesmo dia."
                </p>
                <div>
                  <h4 className="font-semibold text-blue-900">Maria Santos</h4>
                  <span className="text-sm text-gray-500">Cliente Residencial</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Profissionais competentes e preço justo. Nosso PMOC está sempre 
                  em dia graças à Freitas Engenharia."
                </p>
                <div>
                  <h4 className="font-semibold text-blue-900">João Oliveira</h4>
                  <span className="text-sm text-gray-500">Administrador Predial</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Entre em Contato
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Solicite seu orçamento ou tire suas dúvidas conosco
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <h3 className="text-xl font-semibold text-blue-900 mb-6">
                Informações de Contato
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Telefone</h4>
                    <p className="text-gray-600">(21) 97105-0461</p>
                    <p className="text-sm text-gray-500">Atendimento 24h para emergências</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Email</h4>
                    <p className="text-gray-600">contato@freitaseng.com.br</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Área de Atendimento</h4>
                    <p className="text-gray-600">Rio de Janeiro e região metropolitana</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Award className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Responsável Técnico</h4>
                    <p className="text-gray-600">Eng. Ramon de Freitas</p>
                    <p className="text-sm text-gray-500">CREA-RJ Nº 2021106111</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button 
                  size="lg" 
                  className="bg-blue-900 hover:bg-blue-800"
                  onClick={() => window.open('tel:+5521971050461', '_self')}
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Ligar Agora
                </Button>
                <Button 
                  size="lg" 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => window.open('https://wa.me/5521971050461', '_blank')}
                >
                  <WhatsApp className="mr-2 h-5 w-5" />
                  WhatsApp
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-blue-900">Solicitar Orçamento</CardTitle>
                <CardDescription>
                  Preencha o formulário e entraremos em contato em breve
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nome *</Label>
                      <Input id="name" name="name" required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Telefone *</Label>
                      <Input id="phone" name="phone" type="tel" required />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" name="email" type="email" required />
                  </div>
                  
                  <div>
                    <Label htmlFor="company">Empresa/Condomínio</Label>
                    <Input id="company" name="company" />
                  </div>
                  
                  <div>
                    <Label htmlFor="service">Serviço de Interesse</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pmoc">PMOC</SelectItem>
                        <SelectItem value="manutencao-residencial">Manutenção Residencial</SelectItem>
                        <SelectItem value="manutencao-industrial">Manutenção Industrial</SelectItem>
                        <SelectItem value="laudos">Laudos Técnicos</SelectItem>
                        <SelectItem value="playground">Inspeção de Playground</SelectItem>
                        <SelectItem value="projetos">Projetos Mecânicos</SelectItem>
                        <SelectItem value="emergencia">Emergência</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      rows={4}
                      placeholder="Descreva sua necessidade ou dúvida..."
                    />
                  </div>
                  
                  <Button type="submit" className="w-full bg-blue-900 hover:bg-blue-800">
                    Enviar Solicitação
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Freitas Engenharia</h3>
              <p className="text-gray-300 mb-4">
                Especialistas em PMOC e soluções em engenharia mecânica 
                com foco em conformidade e qualidade.
              </p>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>(21) 97105-0461</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>contato@freitaseng.com.br</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-300">
                <li><button onClick={() => scrollToSection('servicos')}>PMOC</button></li>
                <li><button onClick={() => scrollToSection('servicos')}>Manutenção Residencial</button></li>
                <li><button onClick={() => scrollToSection('servicos')}>Manutenção Industrial</button></li>
                <li><button onClick={() => scrollToSection('servicos')}>Laudos Técnicos</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-300">
                <li><button onClick={() => scrollToSection('sobre')}>Sobre Nós</button></li>
                <li><button onClick={() => scrollToSection('contato')}>Contato</button></li>
                <li>Área de Atendimento</li>
                <li>Responsável Técnico</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contato Rápido</h4>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full text-white border-white hover:bg-white hover:text-gray-900"
                  onClick={() => window.open('tel:+5521971050461', '_self')}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Ligar Agora
                </Button>
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700"
                  onClick={() => window.open('https://wa.me/5521971050461', '_blank')}
                >
                  <WhatsApp className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Freitas Engenharia. Todos os direitos reservados.</p>
            <p className="text-sm mt-2">
              CNPJ: 42.912.567/0001-84 | Eng. Ramon de Freitas - CREA-RJ Nº 2021106111
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="rounded-full w-14 h-14 bg-green-600 hover:bg-green-700 shadow-lg animate-bounce"
          onClick={() => window.open('https://wa.me/5521971050461', '_blank')}
        >
          <WhatsApp className="h-6 w-6" />
        </Button>
      </div>

      {/* Mobile Quick Contact Bar */}
      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
          <div className="flex gap-3">
            <Button 
              className="flex-1 bg-red-600 hover:bg-red-700"
              onClick={() => window.open('tel:+5521971050461', '_self')}
            >
              <Phone className="mr-2 h-4 w-4" />
              Ligar
            </Button>
            <Button 
              className="flex-1 bg-green-600 hover:bg-green-700"
              onClick={() => window.open('https://wa.me/5521971050461', '_blank')}
            >
              <WhatsApp className="mr-2 h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

