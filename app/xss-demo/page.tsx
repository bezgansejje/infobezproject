'use client'

import { useState } from 'react'

export default function XSSDemoPage() {
  const [userInput, setUserInput] = useState('')
  const [safeOutput, setSafeOutput] = useState('')
  const [unsafeOutput, setUnsafeOutput] = useState('')
  const [isSafeMode, setIsSafeMode] = useState(true)

  const handleSubmit = () => {
    if (isSafeMode) {
      // Безопасный вывод - экранирование HTML
      const safeText = userInput
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;')
      setSafeOutput(safeText)
    } else {
      // Небезопасный вывод - прямой innerHTML
      setUnsafeOutput(userInput)
    }
  }

  const dangerousScript = "<script>alert('XSS атака!')</script>"
  const imgXSS = "<img src='x' onerror='alert(`XSS через изображение!`)'>"
  const linkXSS = "<a href='javascript:alert(`XSS через ссылку!`)'>Нажми меня</a>"

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Демонстрация XSS уязвимостей</h1>
      <p className="text-gray-600 mb-8">Изучите механизмы межсайтового скриптинга и способы защиты</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Панель управления */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Тестирование XSS</h2>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-medium">Режим работы:</label>
            <div className="flex gap-4">
              <button
                onClick={() => setIsSafeMode(true)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  isSafeMode 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🔒 Безопасный режим
              </button>
              <button
                onClick={() => setIsSafeMode(false)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  !isSafeMode 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                ⚠️ Небезопасный режим
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-medium">Введите текст:</label>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Введите текст для проверки..."
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Проверить
          </button>

          {/* Примеры XSS payloads */}
          <div className="mt-6">
            <h3 className="font-medium text-gray-700 mb-3">Примеры XSS атак:</h3>
            <div className="space-y-2">
              <button
                onClick={() => setUserInput(dangerousScript)}
                className="w-full text-left p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 hover:bg-red-100 transition-colors text-sm"
              >
                {dangerousScript}
              </button>
              <button
                onClick={() => setUserInput(imgXSS)}
                className="w-full text-left p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 hover:bg-red-100 transition-colors text-sm"
              >
                {imgXSS}
              </button>
              <button
                onClick={() => setUserInput(linkXSS)}
                className="w-full text-left p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 hover:bg-red-100 transition-colors text-sm"
              >
                {linkXSS}
              </button>
            </div>
          </div>
        </div>

        {/* Результаты */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              {isSafeMode ? '🛡️ Безопасный вывод' : '⚠️ Небезопасный вывод'}
            </h3>
            <div className={`p-4 rounded-lg border-2 ${
              isSafeMode ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
            }`}>
              {isSafeMode ? (
                <div className="text-gray-700 whitespace-pre-wrap">
                  {safeOutput || 'Результат появится здесь...'}
                </div>
              ) : (
                <div 
                  className="text-gray-700"
                  dangerouslySetInnerHTML={{ __html: unsafeOutput }}
                />
              )}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              {isSafeMode 
                ? 'Текст экранирован и безопасен для отображения'
                : 'Текст обрабатывается как HTML - возможна XSS атака!'}
            </p>
          </div>

          {/* Информация о защите */}
          <div className="card p-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-3">Методы защиты от XSS:</h3>
            <ul className="text-blue-700 text-sm space-y-2">
              <li>• Экранирование HTML-символов (&amp;, &lt;, &gt;, &quot;, &apos;)</li>
              <li>• Использование textContent вместо innerHTML</li>
              <li>• Content Security Policy (CSP)</li>
              <li>• Валидация пользовательского ввода</li>
              <li>• Использование безопасных DOM API</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}