import { useEffect, useState } from "react"
import { ArregloVid } from "../Data/Anuncio"
import "./Carrusel.css"

export const Carrusel = () => {
    const [videos] = useState(ArregloVid)
    const [index, setIndex] = useState(0)
    const [duration, setDuration] = useState(5000)

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIndex((prev) => (prev + 1) % videos.length)
        }, duration)

        return () => clearTimeout(timeout)
    }, [index, duration, videos.length])

    const next = () => {
        setIndex((prev) => (prev + 1) % videos.length)
    }

    const prev = () => {
        setIndex((prev) => (prev - 1 + videos.length) % videos.length)
    }

    return (
        <section className="premium-carrusel-section">
            <div className="carrusel-container">
                {/* Video de fondo */}
                <video
                    key={index}
                    src={videos[index].video}
                    autoPlay
                    muted
                    playsInline
                    className="carrusel-video"
                    onLoadedMetadata={(e) => {
                        const duracion = e.target.duration * 1000 + 300
                        setDuration(duracion)
                    }}
                />

                {/* Contenido superpuesto */}
                <div className="carrusel-overlay-content">
                    <span className="premium-tag">Nuevo Lanzamiento</span>
                    <h2 className="carrusel-title">Descubre la Tecnología</h2>
                    <p className="carrusel-desc">Diseño, fluidez y potencia sin límites.</p>
                </div>

                {/* Botones de navegación */}
                <div className="carrusel-controls">
                    <button className="carrusel-btn prev-btn" onClick={prev} aria-label="Video anterior">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 18-6-6 6-6"/>
                        </svg>
                    </button>
                    <button className="carrusel-btn next-btn" onClick={next} aria-label="Siguiente video">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m9 18 6-6-6-6"/>
                        </svg>
                    </button>
                </div>

                {/* Indicadores */}
                <div className="carrusel-indicators">
                    {videos.map((_, i) => (
                        <button
                            key={i}
                            className={`indicator-dot ${i === index ? 'active' : ''}`}
                            onClick={() => setIndex(i)}
                            aria-label={`Ir al slide ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}