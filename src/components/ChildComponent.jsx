import { useState } from 'react'

const EMPTY_FORM = { message: '', country: '', state: '', city: '', pin: '' }

const FIELDS = [
  { name: 'message', label: 'Message', placeholder: 'Hello from Child!' },
  { name: 'country', label: 'Country' },
  { name: 'state', label: 'State' },
  { name: 'city', label: 'City' },
  { name: 'pin', label: 'PIN code' },
]

function ChildComponent({ onDataSend }) {
  const [form, setForm] = useState(EMPTY_FORM)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()]),
    )
    onDataSend(data)
    setForm(EMPTY_FORM)
  }

  return (
    <section className="card">
      <h2>Child Component</h2>
      <form onSubmit={handleSubmit}>
        {FIELDS.map(({ name, label, placeholder }) => (
          <label key={name} className={`field field-${name}`}>
            {label}
            <input
              name={name}
              value={form[name]}
              placeholder={placeholder}
              onChange={handleChange}
              pattern=".*\S.*"
              title={`Enter a ${label.toLowerCase()}`}
              required
            />
          </label>
        ))}
        <button type="submit">Send Data to Parent</button>
      </form>
    </section>
  )
}

export default ChildComponent
