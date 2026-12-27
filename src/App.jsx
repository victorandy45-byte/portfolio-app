import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

function Home() {
  return (
    <div className="page">
      <h1>Hi, I'm a Frontend Developer</h1>
      <p>I build websites with React.</p>
    </div>
  )
}

function About() {
  return (
    <div className="page">
      <h1>Hi, I'm Victor Andy</h1>
      <p>Frontend Developer. I build websites with React.</p>
      <p>Skills: HTML, CSS, JavaScript, React</p>
    </div>
  )
}

function Projects() {
  const projects = [
    { title: 'Todo App', desc: 'Add, delete and save tasks with localStorage.' },
    { title: 'Weather App', desc: 'Search any city and see live weather from an API.' },
    { title: 'Product Search + Cart', desc: 'Search products, add to cart, total price.' },
    { title: 'Notes App', desc: 'Create and save notes in the browser.' },
  ]

  return (
    <div className="page">
      <h1>My Projects</h1>
      <div className="grid">
        {projects.map((p, index) => (
          <div key={index} className="card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Contact() {
  const [name, setName] = useState('Victor Andy')
  const [message, setMessage] = useState('Hi, I am a developer.')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="page">
      <h1>Contact Me</h1>
      {sent ? (
        <p>Thanks {name}, your message was sent.</p>
      ) : (
        <form onSubmit={handleSubmit} className="form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message"
            required
          />
          <button>Send</button>
        </form>
      )}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<div className="page"><h1>404</h1><p>Page not found</p></div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App