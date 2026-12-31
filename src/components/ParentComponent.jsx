import { useState } from 'react'
import ChildComponent from './ChildComponent'
import Contact from './Contact'

function ParentComponent() {
  const [dataFromChild, setDataFromChild] = useState(null)

  return (
    <main>
      <h1>Parent Component</h1>
      <section className="card" aria-live="polite">
        <h2>Data from child</h2>
        {dataFromChild ? (
          <>
            <p className="message">{dataFromChild.message}</p>
            <Contact
              country={dataFromChild.country}
              state={dataFromChild.state}
              city={dataFromChild.city}
              pin={dataFromChild.pin}
            />
            <button type="button" className="secondary" onClick={() => setDataFromChild(null)}>
              Clear
            </button>
          </>
        ) : (
          <p className="empty">Nothing received yet. Fill in the form below.</p>
        )}
      </section>
      <ChildComponent onDataSend={setDataFromChild} />
    </main>
  )
}

export default ParentComponent
