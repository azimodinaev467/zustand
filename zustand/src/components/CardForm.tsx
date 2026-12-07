import { useState, type FormEvent } from 'react'
import useZustandStore from '../store/useCardStore'

function CardForm() {
  const addZustand = useZustandStore((state) => state.addUser)

  const [name, setName] = useState('')
  const [age, setAge] = useState('')

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = name.trim()
    const parsedAge = Number(age)
    if (!trimmedName || !age || !Number.isInteger(parsedAge) || parsedAge <= 0) return

    const newUser = { id: Date.now(), name: trimmedName, age: parsedAge }
    addZustand(newUser)

    setName('')
    setAge('')
  }

  return (
    <form className="user-form" onSubmit={handleAdd}>
      <label className="field">
        <span>Имя</span>
        <input
          type="text"
          placeholder=""
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>

      <label className="field field-age">
        <span>Возраст</span>
        <input
          type="number"
          placeholder="20"
          min={1}
          max={150}
          value={age}
          onChange={(event) => setAge(event.target.value)}
          required
        />
      </label>

      <button className="btn btn-primary" type="submit">
        Добавить
      </button>
    </form>
  )
}

export default CardForm
