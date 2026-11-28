import './style.css'

const destinations = [
  {
    city: 'Париж',
    country: 'Франція',
    description: 'Місто романтики та незабутньої архітектури',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800'
  },
  {
    city: 'Рим',
    country: 'Італія',
    description: 'Історія, культура та справжня італійська атмосфера',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800'
  },
  {
    city: 'Санторіні',
    country: 'Греція',
    description: 'Білі будинки та неймовірні морські краєвиди',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800'
  },
  {
    city: 'Кіото',
    country: 'Японія',
    description: 'Традиційна культура та мальовничі храми',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800'
  }
]

document.querySelector('#app').innerHTML = `
  <header class="header">
    <a href="#" class="logo">Travel<span>Planner</span></a>

    <nav class="navigation">
      <a href="#home">Головна</a>
      <a href="#destinations">Напрямки</a>
      <a href="#myTripsSection">Мої подорожі</a>
      <a href="#about">Про сервіс</a>
    </nav>

    <a href="#destinations" class="header-button">Почати планування</a>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-content">
        <span class="eyebrow">ТВОЯ ПОДОРОЖ ПОЧИНАЄТЬСЯ ТУТ</span>
        <h1>Відкривай світ.<br>Створюй власні <span>історії.</span></h1>
        <p>
          Плануй подорожі, відкривай неймовірні місця,
          створюй маршрути та контролюй свій бюджет
          в одному місці.
        </p>
        <a href="#destinations" class="primary-button">
          Обрати напрямок <span>→</span>
        </a>
      </div>
    </section>

    <section class="destinations section" id="destinations">
      <div class="section-heading">
        <div>
          <span class="eyebrow">НАТХНЕННЯ ДЛЯ ПОДОРОЖЕЙ</span>
          <h2>Популярні напрямки</h2>
          <p>Обирай місце для своєї наступної пригоди</p>
        </div>
      </div>

      <div class="destination-grid" id="destinationGrid">
        ${destinations.map(place => `
          <article class="destination-card">
            <img src="${place.image}" alt="${place.city}">
            <div class="card-content">
              <span>${place.country}</span>
              <h3>${place.city}</h3>
              <p>${place.description}</p>
              <button class="card-button" data-city="${place.city}">
                Дізнатися більше →
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="my-trips section" id="myTripsSection">
      <span class="eyebrow">ТВОЇ ПРИГОДИ</span>
      <h2>Мої подорожі</h2>
      <p>Тут зберігаються твої заплановані поїздки.</p>

      <div class="trip-filters">
        <input
          type="text"
          id="tripSearch"
          placeholder="🔍 Пошук за назвою або містом..."
        >

        <select id="countryFilter">
          <option value="">Усі країни</option>
        </select>

        <select id="tripSort">
          <option value="newest">Спочатку нові</option>
          <option value="oldest">Спочатку старі</option>
        </select>
      </div>

      <div id="myTrips" class="trips-list"></div>
    </section>

    <section class="about section" id="about">
      <span class="eyebrow">ТВОЇ ПОДОРОЖІ — ТВОЇ ПРАВИЛА</span>
      <h2>Усе для подорожі<br>в одному місці</h2>

      <div class="features">
        <div class="feature">
          <div class="feature-icon">✈️</div>
          <h3>Планування</h3>
          <p>Створюй власні подорожі та зберігай їх у зручному місці.</p>
        </div>

        <div class="feature">
          <div class="feature-icon">📍</div>
          <h3>Маршрути</h3>
          <p>Додавай цікаві місця та організовуй свою поїздку.</p>
        </div>

        <div class="feature">
          <div class="feature-icon">💰</div>
          <h3>Бюджет</h3>
          <p>Плануй витрати та контролюй бюджет подорожі.</p>
        </div>
      </div>
    </section>

    <section class="call-to-action">
      <h2>Готовий до нових відкриттів?</h2>
      <p>Твоя наступна подорож починається з одного рішення.</p>
      <a href="#destinations" class="primary-button">Планувати подорож →</a>
    </section>
  </main>

  <footer class="footer">
    <a href="#" class="logo">Travel<span>Planner</span></a>
    <p>© 2026 TravelPlanner. Плануй свої пригоди.</p>
  </footer>
`

// Відкриття форми створення подорожі
document.querySelectorAll('.card-button').forEach(button => {
  button.addEventListener('click', () => {
    showTripForm(button.dataset.city)
  })
})

// Форма створення подорожі
function showTripForm(city = '') {
  document.querySelector('#tripModal')?.remove()

  const modal = document.createElement('div')
  modal.id = 'tripModal'
  modal.className = 'modal'

  modal.innerHTML = `
    <div class="modal-content">
      <button class="close-modal" id="closeModal">×</button>

      <span class="eyebrow">ТВОЯ НАСТУПНА ПРИГОДА</span>
      <h2>Створи подорож</h2>
      <p class="modal-description">
        Заповни інформацію про свою майбутню поїздку.
      </p>

      <form id="tripForm">
        <label>Назва подорожі</label>
        <input type="text" id="tripName" placeholder="Наприклад, Відпустка в Римі" required>

        <label>Місто</label>
        <input type="text" id="tripCity" value="${city}" placeholder="Введи місто" required>

        <label>Країна</label>
        <input type="text" id="tripCountry" placeholder="Введи країну" required>

        <div class="form-row">
          <div>
            <label>Дата початку</label>
            <input type="date" id="tripStart" required>
          </div>
          <div>
            <label>Дата завершення</label>
            <input type="date" id="tripEnd" required>
          </div>
        </div>

        <label>Бюджет (грн)</label>
        <input type="number" id="tripBudget" min="0" placeholder="Наприклад, 20000" required>

        <label>Опис подорожі</label>
        <textarea id="tripDescription" placeholder="Розкажи про свої плани..."></textarea>

        <button type="submit" class="primary-button submit-button">
          Зберегти подорож
        </button>
      </form>
    </div>
  `

  document.body.appendChild(modal)

  document.querySelector('#closeModal').addEventListener('click', () => {
    modal.remove()
  })

  modal.addEventListener('click', event => {
    if (event.target === modal) modal.remove()
  })

  const startInput = document.querySelector('#tripStart')
  const endInput = document.querySelector('#tripEnd')

  startInput.min = new Date().toISOString().split('T')[0]

  startInput.addEventListener('change', event => {
    endInput.min = event.target.value
  })

  document.querySelector('#tripForm').addEventListener('submit', async event => {
    event.preventDefault()

    if (!currentUser) {
      alert('Спочатку увійди у свій акаунт, щоб зберегти подорож.')
      modal.remove()
      showAuthModal('login')
      return
    }

    const start = startInput.value
    const end = endInput.value

    if (end < start) {
      alert('Дата завершення не може бути раніше дати початку!')
      return
    }

    const submitButton = document.querySelector(
      '#tripForm button[type="submit"]'
    )

    submitButton.disabled = true
    submitButton.textContent = 'Збереження...'

    const requestData = {
      name: document.querySelector('#tripName').value.trim(),
      city: document.querySelector('#tripCity').value.trim(),
      country: document.querySelector('#tripCountry').value.trim(),
      startDate: start,
      endDate: end,
      budget: Number(document.querySelector('#tripBudget').value),
      description: document.querySelector('#tripDescription').value.trim(),
      userId: currentUser.id
    }

    try {
      const response = await fetch(TRIPS_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Не вдалося зберегти подорож.')
      }

      const savedTrip = {
        ...data.trip,
        start: data.trip.startDate,
        end: data.trip.endDate,
        places: [],
        expenses: []
      }

      const trips = JSON.parse(localStorage.getItem('trips') || '[]')
      trips.push(savedTrip)
      localStorage.setItem('trips', JSON.stringify(trips))

      modal.remove()
      renderTrips()

      alert('Подорож успішно збережено в базі даних!')
    } catch (error) {
      console.error('Помилка збереження подорожі:', error)

      alert(error.message === 'Failed to fetch'
        ? 'Не вдалося підключитися до сервера. Перевір, чи запущений backend.'
        : error.message)

      submitButton.disabled = false
      submitButton.textContent = 'Зберегти подорож'
    }
  })
}
// Пошук, фільтрація, сортування та відображення подорожей
function renderTrips() {
  const trips = JSON.parse(localStorage.getItem('trips') || '[]')
  const container = document.querySelector('#myTrips')

  if (!container) return

  // Підготовка старих подорожей
  trips.forEach(trip => {
    trip.places = trip.places || []
    trip.expenses = trip.expenses || []
  })

  localStorage.setItem('trips', JSON.stringify(trips))

  const searchInput = document.querySelector('#tripSearch')
  const countryFilter = document.querySelector('#countryFilter')
  const sortSelect = document.querySelector('#tripSort')

  // Оновлення списку країн
  if (countryFilter) {
    const selectedCountry = countryFilter.value

    const countries = [...new Set(
      trips.map(trip => trip.country).filter(Boolean)
    )].sort()

    countryFilter.innerHTML = `
      <option value="">Усі країни</option>
      ${countries.map(country => `
        <option value="${country}">${country}</option>
      `).join('')}
    `

    countryFilter.value = selectedCountry
  }

  const search = searchInput?.value.toLowerCase().trim() || ''
  const selectedCountry = countryFilter?.value || ''
  const sortOrder = sortSelect?.value || 'newest'

  // Пошук і фільтрація
  let filteredTrips = trips.filter(trip => {
    const matchesSearch =
      String(trip.name || '').toLowerCase().includes(search) ||
      String(trip.city || '').toLowerCase().includes(search)

    const matchesCountry =
      !selectedCountry || trip.country === selectedCountry

    return matchesSearch && matchesCountry
  })

  // Сортування за датою початку
  filteredTrips.sort((a, b) => {
    if (sortOrder === 'oldest') {
      return new Date(a.start) - new Date(b.start)
    }

    return new Date(b.start) - new Date(a.start)
  })

  if (filteredTrips.length === 0) {
    container.innerHTML = trips.length === 0
      ? '<p class="empty-trips">Поки що подорожей немає. Створи свою першу!</p>'
      : '<p class="empty-trips">За твоїм запитом подорожей не знайдено.</p>'

    return
  }

  container.innerHTML = filteredTrips.map(trip => `
    <article class="trip-card">
      <div>
        <span class="eyebrow">${trip.country}</span>
        <h3>${trip.name}</h3>
        <p>📍 ${trip.city}</p>
        <p>📅 ${trip.start} — ${trip.end}</p>
        <p>💰 ${Number(trip.budget).toLocaleString('uk-UA')} грн</p>
        <p>${trip.description || ''}</p>
      </div>

      <div class="trip-actions">
        <button class="route-trip" data-id="${trip.id}">
          Мій маршрут
        </button>

        <button class="budget-trip" data-id="${trip.id}">
          Мій бюджет
        </button>

        <button class="delete-trip" data-id="${trip.id}">
          Видалити
        </button>
      </div>
    </article>
  `).join('')
}

// Відкриття маршруту
function showRoute(tripId) {
  const trips = JSON.parse(localStorage.getItem('trips') || '[]')
  const trip = trips.find(item => item.id === Number(tripId))

  if (!trip) return

  const places = trip.places || []

  document.querySelector('#routeModal')?.remove()

  const modal = document.createElement('div')
  modal.className = 'modal'
  modal.id = 'routeModal'

  modal.innerHTML = `
    <div class="modal-content">
      <button class="close-modal" id="closeRoute">×</button>

      <span class="eyebrow">${trip.country}</span>
      <h2>Маршрут: ${trip.city}</h2>
      <p class="modal-description">
        Додай місця, які хочеш відвідати.
      </p>

      <form id="placeForm">
        <label>Назва місця</label>
        <input
          id="placeName"
          type="text"
          placeholder="Наприклад, Ейфелева вежа"
          required
        >

        <label>Опис</label>
        <input
          id="placeDescription"
          type="text"
          placeholder="Що плануєш побачити?"
        >

        <button type="submit" class="primary-button submit-button">
          Додати місце
        </button>
      </form>

      <h3>Місця для відвідування</h3>
      <div id="routePlaces"></div>
    </div>
  `

  document.body.appendChild(modal)

  function renderPlaces() {
    const container = document.querySelector('#routePlaces')

    if (places.length === 0) {
      container.innerHTML = '<p>Поки що місць немає.</p>'
      return
    }

    container.innerHTML = places.map((place, index) => `
      <div class="route-place">
        <div>
          <h4>${index + 1}. ${place.name}</h4>
          <p>${place.description || ''}</p>
        </div>

        <button class="delete-place" data-index="${index}">
          ×
        </button>
      </div>
    `).join('')

    container.querySelectorAll('.delete-place').forEach(button => {
      button.addEventListener('click', () => {
        places.splice(Number(button.dataset.index), 1)
        savePlaces()
      })
    })
  }

  function savePlaces() {
    trip.places = places

    const updatedTrips = trips.map(item =>
      item.id === trip.id ? trip : item
    )

    localStorage.setItem('trips', JSON.stringify(updatedTrips))
    renderPlaces()
  }

  document.querySelector('#placeForm').addEventListener('submit', event => {
    event.preventDefault()

    places.push({
      name: document.querySelector('#placeName').value,
      description: document.querySelector('#placeDescription').value
    })

    savePlaces()
    event.target.reset()
  })

  document.querySelector('#closeRoute').addEventListener('click', () => {
    modal.remove()
  })

  modal.addEventListener('click', event => {
    if (event.target === modal) modal.remove()
  })

  renderPlaces()
}

// Відкриття бюджету подорожі
function showBudget(tripId) {
  const trips = JSON.parse(localStorage.getItem('trips') || '[]')
  const trip = trips.find(item => item.id === Number(tripId))

  if (!trip) return

  const expenses = trip.expenses || []

  document.querySelector('#budgetModal')?.remove()

  const modal = document.createElement('div')
  modal.className = 'modal'
  modal.id = 'budgetModal'

  modal.innerHTML = `
    <div class="modal-content">
      <button class="close-modal" id="closeBudget">×</button>

      <span class="eyebrow">${trip.country}</span>
      <h2>Бюджет подорожі</h2>
      <p class="modal-description">${trip.name}</p>

      <div class="budget-summary">
        <div>
          <span>Запланований бюджет</span>
          <strong>${Number(trip.budget).toLocaleString('uk-UA')} грн</strong>
        </div>

        <div>
          <span>Витрачено</span>
          <strong id="spentAmount">0 грн</strong>
        </div>

        <div>
          <span>Залишилося</span>
          <strong id="remainingAmount">0 грн</strong>
        </div>
      </div>

      <form id="expenseForm">
        <label>Назва витрати</label>
        <input
          type="text"
          id="expenseName"
          placeholder="Наприклад, готель"
          required
        >

        <label>Категорія</label>
        <select id="expenseCategory">
          <option value="Транспорт">Транспорт</option>
          <option value="Проживання">Проживання</option>
          <option value="Харчування">Харчування</option>
          <option value="Розваги">Розваги</option>
          <option value="Інше">Інше</option>
        </select>

        <label>Сума (грн)</label>
        <input
          type="number"
          id="expenseAmount"
          min="1"
          placeholder="Наприклад, 1500"
          required
        >

        <label>Дата</label>
        <input type="date" id="expenseDate" required>

        <button type="submit" class="primary-button submit-button">
          Додати витрату
        </button>
      </form>

      <h3>Список витрат</h3>
      <div id="expensesList"></div>
    </div>
  `

  document.body.appendChild(modal)

  function renderExpenses() {
    const spent = expenses.reduce(
      (total, expense) => total + Number(expense.amount),
      0
    )

    const remaining = Number(trip.budget) - spent

    document.querySelector('#spentAmount').textContent =
      `${spent.toLocaleString('uk-UA')} грн`

    document.querySelector('#remainingAmount').textContent =
      `${remaining.toLocaleString('uk-UA')} грн`

    const container = document.querySelector('#expensesList')

    if (expenses.length === 0) {
      container.innerHTML = '<p>Витрат поки що немає.</p>'
      return
    }

    container.innerHTML = expenses.map((expense, index) => `
      <div class="expense-item">
        <div>
          <strong>${expense.name}</strong>
          <p>${expense.category} · ${expense.date}</p>
        </div>

        <div class="expense-actions">
          <strong>${Number(expense.amount).toLocaleString('uk-UA')} грн</strong>
          <button class="delete-expense" data-index="${index}">
            ×
          </button>
        </div>
      </div>
    `).join('')

    container.querySelectorAll('.delete-expense').forEach(button => {
      button.addEventListener('click', () => {
        expenses.splice(Number(button.dataset.index), 1)
        saveExpenses()
      })
    })
  }

  function saveExpenses() {
    trip.expenses = expenses

    const updatedTrips = trips.map(item =>
      item.id === trip.id ? trip : item
    )

    localStorage.setItem('trips', JSON.stringify(updatedTrips))
    renderExpenses()
  }

  document.querySelector('#expenseForm').addEventListener('submit', event => {
    event.preventDefault()

    expenses.push({
      name: document.querySelector('#expenseName').value.trim(),
      category: document.querySelector('#expenseCategory').value,
      amount: Number(document.querySelector('#expenseAmount').value),
      date: document.querySelector('#expenseDate').value
    })

    saveExpenses()
    event.target.reset()
  })

  document.querySelector('#closeBudget').addEventListener('click', () => {
    modal.remove()
  })

  modal.addEventListener('click', event => {
    if (event.target === modal) modal.remove()
  })

  renderExpenses()
}
// Обробники кнопок у списку подорожей
document.querySelector('#myTrips').addEventListener('click', event => {
  const routeButton = event.target.closest('.route-trip')
  const budgetButton = event.target.closest('.budget-trip')
  const deleteButton = event.target.closest('.delete-trip')

  if (routeButton) {
    showRoute(routeButton.dataset.id)
  }

  if (budgetButton) {
    showBudget(budgetButton.dataset.id)
  }

  if (deleteButton) {
    if (!currentUser) {
      alert('Увійди в акаунт, щоб видаляти подорожі.')
      return
    }

    const tripId = Number(deleteButton.dataset.id)

    if (!confirm('Точно хочеш видалити цю подорож?')) {
      return
    }

    deleteTripFromApi(tripId)
  }
})

// Видалення подорожі з PostgreSQL
async function deleteTripFromApi(tripId) {
  try {
    const response = await fetch(
      `${TRIPS_API_URL}/${tripId}/user/${currentUser.id}`,
      { method: 'DELETE' }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Не вдалося видалити подорож.')
    }

    const trips = JSON.parse(localStorage.getItem('trips') || '[]')
    const updatedTrips = trips.filter(
      trip => Number(trip.id) !== Number(tripId)
    )

    localStorage.setItem('trips', JSON.stringify(updatedTrips))
    renderTrips()
  } catch (error) {
    console.error('Помилка видалення подорожі:', error)
    alert(error.message === 'Failed to fetch'
      ? 'Не вдалося підключитися до сервера.'
      : error.message)
  }
}

// Обробники пошуку, фільтрації та сортування
document.querySelector('#tripSearch').addEventListener('input', renderTrips)

document.querySelector('#countryFilter').addEventListener('change', renderTrips)

document.querySelector('#tripSort').addEventListener('change', renderTrips)

// Кнопки відкриття форми
document.querySelectorAll('.header-button, .primary-button').forEach(button => {
  if (button.textContent.toLowerCase().includes('план')) {
    button.addEventListener('click', event => {
      event.preventDefault()
      showTripForm()
    })
  }
})

// Завантаження подорожей
renderTrips()

// ===============================
// РЕЄСТРАЦІЯ ТА АВТОРИЗАЦІЯ
// ===============================

const API_URL = 'http://localhost:5070/api/Auth'
const TRIPS_API_URL = 'http://localhost:5070/api/Trips'

let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null')

// Завантаження подорожей поточного користувача з PostgreSQL
async function loadTripsFromApi() {
  const container = document.querySelector('#myTrips')

  if (!currentUser) {
    localStorage.setItem('trips', JSON.stringify([]))
    renderTrips()
    return
  }

  try {
    const response = await fetch(
      `${TRIPS_API_URL}/user/${currentUser.id}`
    )

    if (!response.ok) {
      throw new Error('Не вдалося завантажити подорожі з сервера.')
    }

    const serverTrips = await response.json()
    const oldTrips = JSON.parse(localStorage.getItem('trips') || '[]')

    const trips = serverTrips.map(serverTrip => {
      const oldTrip = oldTrips.find(
        item => Number(item.id) === Number(serverTrip.id)
      )

      return {
        ...serverTrip,
        start: serverTrip.startDate,
        end: serverTrip.endDate,
        places: oldTrip?.places || [],
        expenses: oldTrip?.expenses || []
      }
    })

    localStorage.setItem('trips', JSON.stringify(trips))
    renderTrips()
  } catch (error) {
    console.error('Помилка завантаження подорожей:', error)

    if (container) {
      container.innerHTML = `
        <p class="empty-trips">
          Не вдалося завантажити подорожі. Перевір підключення до сервера.
        </p>
      `
    }
  }
}
// Додаємо кнопки авторизації в шапку сайту
const authContainer = document.createElement('div')
authContainer.className = 'auth-buttons'
authContainer.id = 'authContainer'

document.querySelector('.header').appendChild(authContainer)

// Оновлення кнопок залежно від стану входу
function renderAuthButtons() {
  authContainer.innerHTML = ''

  if (currentUser) {
    const userName = document.createElement('span')
    userName.className = 'user-name'
    userName.textContent = `Привіт, ${currentUser.name}!`

    const logoutButton = document.createElement('button')
    logoutButton.className = 'auth-button'
    logoutButton.textContent = 'Вийти'

    logoutButton.addEventListener('click', () => {
      currentUser = null
      localStorage.removeItem('currentUser')
      localStorage.setItem('trips', JSON.stringify([]))
      renderAuthButtons()
      renderTrips()
      alert('Ти вийшла з акаунта.')
    })

    authContainer.append(userName, logoutButton)
  } else {
    const loginButton = document.createElement('button')
    loginButton.className = 'auth-button'
    loginButton.textContent = 'Увійти'

    loginButton.addEventListener('click', () => {
      showAuthModal('login')
    })

    const registerButton = document.createElement('button')
    registerButton.className = 'auth-button auth-register'
    registerButton.textContent = 'Реєстрація'

    registerButton.addEventListener('click', () => {
      showAuthModal('register')
    })

    authContainer.append(loginButton, registerButton)
  }
}

// Створення форми входу та реєстрації
function showAuthModal(mode = 'login') {
  document.querySelector('#authModal')?.remove()

  const modal = document.createElement('div')
  modal.className = 'modal'
  modal.id = 'authModal'

  function renderForm() {
    const isRegister = mode === 'register'

    modal.querySelector('.modal-content').innerHTML = `
      <button class="close-modal" id="closeAuthModal">×</button>

      <span class="eyebrow">TRAVELPLANNER</span>

      <h2>${isRegister ? 'Створення акаунта' : 'Вхід в акаунт'}</h2>

      <p class="modal-description">
        ${isRegister
          ? 'Зареєструйся, щоб користуватися сервісом.'
          : 'Увійди, щоб продовжити планування подорожей.'}
      </p>

      <form id="authForm">
        ${isRegister ? `
          <label>Ім'я</label>
          <input
            type="text"
            id="authName"
            placeholder="Введи своє ім'я"
            required
          >
        ` : ''}

        <label>Електронна пошта</label>
        <input
          type="email"
          id="authEmail"
          placeholder="example@gmail.com"
          required
        >

        <label>Пароль</label>
        <input
          type="password"
          id="authPassword"
          placeholder="Мінімум 8 символів"
          minlength="8"
          required
        >

        <p id="authMessage" class="auth-message"></p>

        <button type="submit" class="primary-button submit-button">
          ${isRegister ? 'Зареєструватися' : 'Увійти'}
        </button>
      </form>

      <p class="auth-switch">
        ${isRegister
          ? 'Вже маєш акаунт?'
          : 'Ще не маєш акаунта?'}
        <button type="button" id="switchAuth">
          ${isRegister ? 'Увійти' : 'Зареєструватися'}
        </button>
      </p>
    `

    modal.querySelector('#closeAuthModal').addEventListener('click', () => {
      modal.remove()
    })

    modal.querySelector('#switchAuth').addEventListener('click', () => {
      mode = isRegister ? 'login' : 'register'
      renderForm()
    })

    modal.querySelector('#authForm').addEventListener('submit', async event => {
      event.preventDefault()

      const message = modal.querySelector('#authMessage')
      const submitButton = modal.querySelector(
        '#authForm button[type="submit"]'
      )

      const email = modal.querySelector('#authEmail').value.trim()
      const password = modal.querySelector('#authPassword').value

      const requestData = {
        email,
        password
      }

      if (isRegister) {
        requestData.name = modal.querySelector('#authName').value.trim()
      }

      submitButton.disabled = true
      submitButton.textContent = 'Зачекай...'
      message.textContent = ''

      try {
        const response = await fetch(
          `${API_URL}/${isRegister ? 'register' : 'login'}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Не вдалося виконати запит.')
        }

        if (isRegister) {
          message.textContent = 'Реєстрація успішна! Тепер увійди.'
          message.className = 'auth-message auth-success'

          mode = 'login'

          setTimeout(() => {
            renderForm()
          }, 1200)

          return
        }

        currentUser = data.user
        localStorage.setItem('currentUser', JSON.stringify(currentUser))

        modal.remove()
        renderAuthButtons()
        await loadTripsFromApi()

        alert(`Вітаємо, ${currentUser.name}! Вхід успішний.`)

      } catch (error) {
        message.textContent =
          error.message === 'Failed to fetch'
            ? 'Не вдалося підключитися до сервера. Перевір, чи запущений backend.'
            : error.message

        message.className = 'auth-message auth-error'

      } finally {
        submitButton.disabled = false
        submitButton.textContent = isRegister
          ? 'Зареєструватися'
          : 'Увійти'
      }
    })
  }

  modal.innerHTML = '<div class="modal-content"></div>'

  document.body.appendChild(modal)

  modal.addEventListener('click', event => {
    if (event.target === modal) modal.remove()
  })

  renderForm()
}

// Відображаємо кнопки авторизації та завантажуємо подорожі
renderAuthButtons()
loadTripsFromApi()