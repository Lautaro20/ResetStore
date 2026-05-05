import { useState } from "react"
import "./Comentarios.css"

export const Comentarios = () => {
  const [comentarios, setComentarios] = useState([
    {
      nombre: "Juan Pérez",
      texto: "Excelente servicio, el envío fue rapidísimo 🚀",
      rating: 5
    },
    {
      nombre: "Lucía Gómez",
      texto: "Muy buenos precios y atención.",
      rating: 4
    }
  ])

  const [nuevo, setNuevo] = useState({
    nombre: "",
    texto: "",
    rating: 5
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!nuevo.nombre || !nuevo.texto) return

    setComentarios([nuevo, ...comentarios])
    setNuevo({ nombre: "", texto: "", rating: 5 })
  }

  return (
    <section className="comentarios-section">
      <div className="header">
        <h2>Opiniones de clientes</h2>
        <p>Lo que dicen nuestros compradores</p>
      </div>

      {/* FORM */}
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tu nombre"
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
        />

        <textarea
          placeholder="Escribí tu comentario..."
          value={nuevo.texto}
          onChange={(e) => setNuevo({ ...nuevo, texto: e.target.value })}
        />

        <select
          value={nuevo.rating}
          onChange={(e) => setNuevo({ ...nuevo, rating: Number(e.target.value) })}
        >
          <option value={5}>⭐⭐⭐⭐⭐</option>
          <option value={4}>⭐⭐⭐⭐</option>
          <option value={3}>⭐⭐⭐</option>
          <option value={2}>⭐⭐</option>
          <option value={1}>⭐</option>
        </select>

        <button type="submit">
          <span>Publicar Opinión</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </form>

      {/* LISTA */}
      <div className="lista">
        {comentarios.map((c, i) => (
          <div className="card-comentario" key={i}>
            <div className="top">
              <h4>{c.nombre}</h4>
              <span>{"⭐".repeat(c.rating)}</span>
            </div>
            <p>{c.texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}