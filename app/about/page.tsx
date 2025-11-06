export default function AboutPage() {
    return (
      <section className="py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              О проекте <span className="gradient-text">Bezgansejje</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Исследовательская платформа для глубокого изучения веб-безопасности
            </p>
          </div>
  
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Наша миссия</h2>
              <p className="text-gray-600 mb-4">
                Сделать изучение информационной безопасности доступным и понятным 
                для каждого разработчика через практические примеры и интерактивные демонстрации.
              </p>
              <p className="text-gray-600">
                Мы верим, что лучший способ научиться защищаться - это понять, как работают атаки.
              </p>
            </div>
  
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">📚 Что вы узнаете</h2>
              <ul className="text-gray-600 space-y-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Принципы XSS атак и защита от них
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                  Механизмы CSRF и способы защиты
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Безопасная аутентификация
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                  Современные практики безопасности
                </li>
              </ul>
            </div>
          </div>
  
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">🚀 Начните обучение сегодня</h2>
            <p className="mb-6 opacity-90">
              Присоединяйтесь к сообществу разработчиков, заботящихся о безопасности
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/xss-demo"
                className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Изучить XSS
              </a>
              <a
                href="/csrf-demo"
                className="px-6 py-3 bg-transparent border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Изучить CSRF
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }