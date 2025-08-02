"use client"

import { useState } from "react"
import {
  Star,
  Users,
  TrendingUp,
  Globe,
  Menu,
  X,
  ChevronRight,
  Heart,
  MessageCircle,
  Share2,
  Clock,
  User,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react"

const topLeagues = [
  {
    id: "premier",
    name: "Premier League",
    country: "Inglaterra",
    teams: ["Arsenal", "Chelsea", "Liverpool", "Manchester City", "Manchester United", "Tottenham"],
  },
  {
    id: "laliga",
    name: "La Liga",
    country: "España",
    teams: ["Real Madrid", "Barcelona", "Atlético Madrid", "Sevilla", "Valencia", "Real Sociedad"],
  },
  {
    id: "bundesliga",
    name: "Bundesliga",
    country: "Alemania",
    teams: [
      "Bayern Munich",
      "Borussia Dortmund",
      "RB Leipzig",
      "Bayer Leverkusen",
      "Eintracht Frankfurt",
      "Borussia Mönchengladbach",
    ],
  },
  {
    id: "seriea",
    name: "Serie A",
    country: "Italia",
    teams: ["Juventus", "AC Milan", "Inter Milan", "Napoli", "AS Roma", "Lazio"],
  },
  {
    id: "ligue1",
    name: "Ligue 1",
    country: "Francia",
    teams: ["PSG", "Olympique Marseille", "AS Monaco", "Lyon", "Lille", "Nice"],
  },
]

const latestNews = [
  {
    id: 1,
    title: "Mbappé marca doblete en la victoria del Real Madrid",
    summary: "El delantero francés brilló en el Santiago Bernabéu con dos goles espectaculares.",
    category: "La Liga",
    time: "2 horas",
    image: "/placeholder.svg?height=200&width=300",
    likes: 234,
    comments: 45,
  },
  {
    id: 2,
    title: "Manchester City confirma lesión de Haaland",
    summary: "El noruego estará fuera de las canchas por aproximadamente 3 semanas.",
    category: "Premier League",
    time: "4 horas",
    image: "/placeholder.svg?height=200&width=300",
    likes: 189,
    comments: 67,
  },
  {
    id: 3,
    title: "Bayern Munich busca refuerzos en enero",
    summary: "Los bávaros exploran el mercado de invierno para fortalecer su mediocampo.",
    category: "Bundesliga",
    time: "6 horas",
    image: "/placeholder.svg?height=200&width=300",
    likes: 156,
    comments: 32,
  },
]

const latestTransfers = [
  {
    id: 1,
    player: "Viktor Gyokeres",
    from: "Sporting CP",
    to: "Arsenal",
    fee: "€85M",
    status: "Rumor",
    image: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 2,
    player: "Jamal Musiala",
    from: "Bayern Munich",
    to: "Manchester City",
    fee: "€120M",
    status: "Negociando",
    image: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 3,
    player: "Rafael Leão",
    from: "AC Milan",
    to: "PSG",
    fee: "€90M",
    status: "Confirmado",
    image: "/placeholder.svg?height=80&width=80",
  },
]

export default function FootballNews() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedTeams, setSelectedTeams] = useState([]) // <--- CORREGIDO
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const toggleTeamSelection = (team) => {
    setSelectedTeams((prev) => (prev.includes(team) ? prev.filter((t) => t !== team) : [...prev, team]))
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Globe className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">FutbolGlobal</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#noticias" className="text-gray-700 hover:text-blue-600 transition-colors">
                Noticias
              </a>
              <a href="#fichajes" className="text-gray-700 hover:text-blue-600 transition-colors">
                Fichajes
              </a>
              <a href="#equipos" className="text-gray-700 hover:text-blue-600 transition-colors">
                Equipos
              </a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">
                Nosotros
              </a>
              {!isLoggedIn ? (
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Iniciar Sesión
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-600" />
                  <span className="text-gray-700">Usuario</span>
                </div>
              )}
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#noticias" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                Noticias
              </a>
              <a href="#fichajes" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                Fichajes
              </a>
              <a href="#equipos" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                Equipos
              </a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-blue-600">
                Nosotros
              </a>
              <button
                onClick={() => setIsLoggedIn(true)}
                className="block w-full text-left px-3 py-2 text-blue-600 font-medium"
              >
                Iniciar Sesión
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Las Mejores Noticias del
              <span className="text-blue-200"> Fútbol Mundial</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Mantente al día con las últimas noticias, fichajes y análisis del fútbol europeo. Sigue a tus equipos
              favoritos y únete a la conversación.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center">
              Únete Ahora
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Todo el Fútbol en un Solo Lugar</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubre por qué somos la plataforma líder en noticias deportivas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Noticias en Tiempo Real</h3>
              <p className="text-gray-600">Recibe las últimas noticias del fútbol mundial al instante, 24/7.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mercado de Fichajes</h3>
              <p className="text-gray-600">Sigue todos los movimientos del mercado de transferencias.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Equipos Favoritos</h3>
              <p className="text-gray-600">Personaliza tu experiencia siguiendo a tus equipos favoritos.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Comunidad Activa</h3>
              <p className="text-gray-600">Comparte opiniones y debata con otros fanáticos del fútbol.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section id="noticias" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Últimas Noticias</h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center">
              Ver todas
              <ChevronRight className="ml-1 h-4 w-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestNews.map((news) => (
              <article
                key={news.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <img src={news.image || "/placeholder.svg"} alt={news.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-600 font-medium">{news.category}</span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="h-4 w-4 mr-1" />
                      {news.time}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{news.summary}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center text-gray-500 hover:text-red-500 transition-colors">
                        <Heart className="h-4 w-4 mr-1" />
                        {news.likes}
                      </button>
                      <button className="flex items-center text-gray-500 hover:text-blue-500 transition-colors">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        {news.comments}
                      </button>
                    </div>
                    <button className="text-gray-500 hover:text-gray-700 transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transfer Market Section */}
      <section id="fichajes" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mercado de Fichajes</h2>
            <p className="text-xl text-gray-600">Los últimos movimientos del mercado de transferencias</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Jugador
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Desde
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Hacia
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Precio
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {latestTransfers.map((transfer) => (
                    <tr key={transfer.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img
                            src={transfer.image || "/placeholder.svg"}
                            alt={transfer.player}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{transfer.player}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transfer.from}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transfer.to}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{transfer.fee}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            transfer.status === "Confirmado"
                              ? "bg-green-100 text-green-800"
                              : transfer.status === "Negociando"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {transfer.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Favorite Teams Section */}
      <section id="equipos" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Elige tus Equipos Favoritos</h2>
            <p className="text-xl text-gray-600">
              Personaliza tu experiencia siguiendo a tus equipos de las grandes ligas europeas
            </p>
          </div>

          <div className="space-y-8">
            {topLeagues.map((league) => (
              <div key={league.id} className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{league.name}</h3>
                <p className="text-gray-600 mb-6">{league.country}</p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {league.teams.map((team) => (
                    <button
                      key={team}
                      onClick={() => toggleTeamSelection(team)}
                      className={`p-4 rounded-lg border-2 transition-all text-center ${
                        selectedTeams.includes(team)
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-200 hover:border-blue-300 text-gray-700"
                      }`}
                    >
                      <div className="text-sm font-medium">{team}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {selectedTeams.length > 0 && (
            <div className="text-center mt-8">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Guardar Equipos Favoritos ({selectedTeams.length})
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                La Plataforma de Fútbol Más Completa
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                FutbolGlobal es tu destino definitivo para mantenerte informado sobre el mundo del fútbol. Desde las
                grandes ligas europeas hasta los fichajes más sorprendentes, cubrimos todo lo que necesitas saber.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Únete a nuestra comunidad de millones de fanáticos del fútbol, comenta las noticias, sigue a tus equipos
                favoritos y no te pierdas ningún detalle de la pasión más grande del mundo.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">1M+</div>
                  <div className="text-gray-600">Usuarios Activos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">24/7</div>
                  <div className="text-gray-600">Cobertura</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=600"
                alt="Estadio de fútbol"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contáctanos</h2>
            <p className="text-xl text-gray-600">¿Tienes alguna pregunta? Estamos aquí para ayudarte</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-blue-600 mr-4" />
                  <div>
                    <div className="font-medium text-gray-900">Email</div>
                    <div className="text-gray-600">contacto@futbolglobal.com</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-blue-600 mr-4" />
                  <div>
                    <div className="font-medium text-gray-900">Teléfono</div>
                    <div className="text-gray-600">+34 123 456 789</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-blue-600 mr-4" />
                  <div>
                    <div className="font-medium text-gray-900">Dirección</div>
                    <div className="text-gray-600">Madrid, España</div>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tu mensaje"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Globe className="h-8 w-8 text-blue-400" />
                <span className="ml-2 text-xl font-bold">FutbolGlobal</span>
              </div>
              <p className="text-gray-400 mb-4">Tu fuente confiable para las últimas noticias del fútbol mundial.</p>
              <div className="flex space-x-4">
                <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Youtube className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Ligas</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Premier League
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    La Liga
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Serie A
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Bundesliga
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Ligue 1
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Servicios</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Noticias
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Fichajes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Resultados
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Estadísticas
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Newsletter
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Política de Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Términos de Uso
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cookies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FutbolGlobal. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
} 