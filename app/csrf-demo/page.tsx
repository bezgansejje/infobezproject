'use client'

import { useState } from 'react'

interface Transaction {
  id: number
  amount: number
  to: string
  date: string
  status: 'pending' | 'completed' | 'failed'
}

export default function CSRFDemoPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, amount: 1000, to: 'Иван Иванов', date: '2024-01-15', status: 'completed' },
    { id: 2, amount: 500, to: 'Петр Петров', date: '2024-01-16', status: 'completed' },
  ])
  
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')
  const [isProtected, setIsProtected] = useState(true)
  const [csrfToken, setCsrfToken] = useState('abc123xyz')

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!amount || !recipient) return

    const newTransaction: Transaction = {
      id: transactions.length + 1,
      amount: parseInt(amount),
      to: recipient,
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    }

    setTransactions([...transactions, newTransaction])
    setAmount('')
    setRecipient('')
    
    alert(`Перевод ${amount} руб. пользователю ${recipient} выполнен!`)
  }

  const handleMaliciousTransfer = () => {
    // Имитация CSRF атаки - перевод без ведома пользователя
    const maliciousTransaction: Transaction = {
      id: transactions.length + 1,
      amount: 1500,
      to: 'Злоумышленник',
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    }

    setTransactions([...transactions, maliciousTransaction])
    alert('⚠️ CSRF атака! Деньги переведены злоумышленнику без вашего ведома!')
  }

  const generateCSRFToken = () => {
    const newToken = Math.random().toString(36).substring(2, 15)
    setCsrfToken(newToken)
    return newToken
  }

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Демонстрация CSRF уязвимостей</h1>
      <p className="text-gray-600 mb-8">Изучите механизмы межсайтовой подделки запросов и способы защиты</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Левая колонка - Формы перевода */}
        <div className="space-y-6">
          {/* Защищенная форма */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-xl font-semibold">Безопасный перевод</h2>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                Защищено
              </span>
            </div>
            
            <form onSubmit={handleTransfer}>
              {isProtected && (
                <input
                  type="hidden"
                  name="csrf_token"
                  value={csrfToken}
                />
              )}
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2 font-medium">Сумма:</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Введите сумму"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 mb-2 font-medium">Получатель:</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Введите имя получателя"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Выполнить перевод
              </button>
            </form>
          </div>

          {/* Небезопасная форма и CSRF атака */}
          <div className="card p-6 border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-xl font-semibold">CSRF Атака</h2>
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                Опасность
              </span>
            </div>

            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm mb-3">
                Злоумышленник может заставить вас выполнить перевод без вашего ведома через:
              </p>
              <ul className="text-red-600 text-sm space-y-1">
                <li>• Скрытую форму на вредоносном сайте</li>
                <li>• Поддельную ссылку в email</li>
                <li>• XSS уязвимость на другом сайте</li>
              </ul>
            </div>

            <button
              onClick={handleMaliciousTransfer}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors mb-3"
            >
              🔓 Имитировать CSRF атаку
            </button>

            <button
              onClick={() => setIsProtected(!isProtected)}
              className={`w-full py-3 rounded-lg font-medium border transition-colors ${
                isProtected 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              {isProtected ? '❌ Отключить защиту' : '✅ Включить защиту'}
            </button>
          </div>
        </div>

        {/* Правая колонка - История транзакций и информация */}
        <div className="space-y-6">
          {/* История транзакций */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-4">История переводов</h2>
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className={`p-3 border rounded-lg ${
                    transaction.to === 'Злоумышленник' 
                      ? 'border-red-200 bg-red-50' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-800">{transaction.to}</p>
                      <p className="text-sm text-gray-500">{transaction.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{transaction.amount} руб.</p>
                      <span className={`text-xs px-2 py-1 rounded ${
                        transaction.to === 'Злоумышленник'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {transaction.to === 'Злоумышленник' ? 'CSRF АТАКА!' : 'Успешно'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Информация о защите */}
          <div className="card p-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-3">Методы защиты от CSRF:</h3>
            <ul className="text-blue-700 text-sm space-y-2">
              <li>• <strong>CSRF-токены</strong> - уникальные токены для каждой формы</li>
              <li>• <strong>SameSite cookies</strong> - ограничение cross-origin запросов</li>
              <li>• <strong>Проверка Referer/Origin заголовков</strong></li>
              <li>• <strong>Двойная отправка cookies</strong></li>
              <li>• <strong>Капча</strong> для критических операций</li>
            </ul>
          </div>

          {/* Текущий CSRF токен */}
          <div className="card p-6 bg-green-50 border-green-200">
            <h3 className="font-semibold text-green-800 mb-2">Текущий CSRF токен:</h3>
            <div className="flex items-center gap-3">
              <code className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-mono">
                {csrfToken}
              </code>
              <button
                onClick={generateCSRFToken}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
              >
                Обновить
              </button>
            </div>
            <p className="text-green-700 text-sm mt-2">
              Этот токен проверяется на сервере для каждого запроса
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}