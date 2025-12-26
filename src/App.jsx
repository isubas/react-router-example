import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="card">
        <p id="p1" className="pragraf">
          Merhaba <span>Dünya!</span>
        </p>
      </div>
    </>
  )
}

export default App
