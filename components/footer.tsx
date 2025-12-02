"use client"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Портфолио</h3>
            <p className="text-sm text-muted-foreground">
              Веб-разработчик, создающий современные и функциональные веб-приложения.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Быстрые ссылки</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-foreground transition-colors">
                  О себе
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-foreground transition-colors">
                  Навыки
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-foreground transition-colors">
                  Проекты
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-foreground transition-colors">
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Информация</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                📧{" "}
                <a href="mailto:hello@example.com" className="hover:text-foreground transition-colors">
                  hello@example.com
                </a>
              </p>
              <p>📍 Ваш город, Ваша страна</p>
              <p>💼 Открыт для предложений</p>
            </div>
          </div>
        </div>

        {/* AI Usage and JavaScript Functionality Info */}
        <div className="border-t border-border pt-8 space-y-4">
          <div className="bg-secondary/20 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">🤖 Использованная нейросеть:</span> ChatGPT
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">⏱️ Время выполнения:</span> ~20 минут
            </p>
          </div>

          <div className="bg-primary/10 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-primary">✨ Реализованный JavaScript функционал:</span>
            </p>
            <ul className="text-sm text-muted-foreground mt-2 space-y-1">
              <li>• Динамическое переключение темы (светлая/темная)</li>
              <li>• Плавная прокрутка к секциям при нажатии на ссылки</li>
              <li>• Анимация появления элементов при прокрутке (Intersection Observer)</li>
              <li>• Интерактивная форма обратной связи с валидацией</li>
              <li>• Адаптивное мобильное меню с анимацией</li>
              <li>• Эффект изменения стиля заголовка при прокрутке</li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-8 pt-8 border-t border-border text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Все права защищены. Сделано с ❤️ для вас.</p>
        </div>
      </div>
    </footer>
  )
}
