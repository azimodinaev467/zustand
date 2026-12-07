import CardForm from './components/CardForm'
import CardList from './components/CardList'
import useZustandStore from './store/useCardStore'
import './App.css'

function App() {
  const userCount = useZustandStore((state) => state.users.length)

  return (
    <main className="page">
      <div className="container">
        <header className="page-header">
          <div>
            <h1>Пользователи</h1>
            <p className="subtitle">Добавление, редактирование и удаление записей</p>
          </div>
          <span className="count-badge" aria-label={`Всего пользователей: ${userCount}`}>
            {userCount}
          </span>
        </header>

        <section className="panel" aria-label="Добавить пользователя">
          <h2 className="panel-title">Новый пользователь</h2>
          <CardForm />
        </section>

        <section className="panel" aria-label="Список пользователей">
          <div className="panel-header">
            <h2 className="panel-title">Список</h2>
            <span className="panel-meta">Всего: {userCount}</span>
          </div>
          <CardList />
        </section>
      </div>
    </main>
  )
}

export default App
