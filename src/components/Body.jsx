import { useContext } from 'react'
import ThemeContext from '../context/ThemeContext'

const Body = () => {
  const { theme } = useContext(ThemeContext)
  return (
    <main>
      <section>
        <h2>Welcome to {theme} MyApp</h2>
        <p>This app demonstrates how to use React Context for light/dark theme switching.</p>
      </section>

      <section>
        <div>
          <h3>⚡ Fast</h3>
          <p>Lightweight and snappy performance using React.</p>
        </div>
        <div>
          <h3>🎨 Themed</h3>
          <p>Toggle between light and dark mode instantly.</p>
        </div>
        <div>
          <h3>🧠 Simple</h3>
          <p>Built using clean and understandable code patterns.</p>
        </div>
      </section>
    </main>
  )
}

export default Body