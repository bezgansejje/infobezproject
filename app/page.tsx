export default function HomePage() {
  const features = [
    {
      title: "XSS Защита",
      description: "Изучите механизмы защиты от межсайтового скриптинга",
      href: "/xss-demo",
      icon: "🛡️"
    },
    {
      title: "CSRF Защита",
      description: "Защититесь от межсайтовой подделки запросов",
      href: "/csrf-demo",
      icon: "🔒"
    },
    {
      title: "Аутентификация",
      description: "Безопасная система входа и регистрации",
      href: "/login",
      icon: "👤"
    }
  ];

  return (
    <div className="container-custom section-padding">
      {/* Hero секция */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Лабораторная работа по информационной безопасности
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Практическое изучение защиты веб-приложений от XSS и CSRF атак
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/xss-demo"
            className="btn-primary"
          >
            Изучить XSS
          </a>
          <a
            href="/about"
            className="btn-secondary"
          >
            О проекте
          </a>
        </div>
      </section>

      {/* Особенности */}
      <section className="py-12">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
          Основные разделы
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card p-6 text-center"
            >
              <div className="text-2xl mb-4">{feature.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                {feature.description}
              </p>
              <a
                href={feature.href}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Перейти →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Информационный блок */}
      <section className="card p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Почему это важно?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Понимание уязвимостей веб-безопасности необходимо для создания 
          защищённых приложений. На практике изучаем самые распространённые 
          атаки и эффективные методы защиты.
        </p>
      </section>
    </div>
  );
}