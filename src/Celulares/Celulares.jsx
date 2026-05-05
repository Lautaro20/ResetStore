import { useEffect, useState } from "react"
import { Xiaomi } from "../Data/CelularesXiaomi"
import "./Celulares.css"

export const Celulares = () => {
    // 🔁 Duplicamos para efecto infinito
    const lista = [...Xiaomi, ...Xiaomi]

    const [index, setIndex] = useState(0)

    // Autoplay
    useEffect(() => {
        const intervalo = setInterval(() => {
            setIndex((prev) => prev + 1)
        }, 2500)

        return () => clearInterval(intervalo)
    }, [])

    // 🔥 Reset invisible (loop infinito real)
    useEffect(() => {
        if (index >= Xiaomi.length) {
            setTimeout(() => {
                setIndex(0)
            }, 600) // Coincide con la transición CSS
        }
    }, [index])

    const next = () => {
        setIndex((prev) => prev + 1)
    }

    const prev = () => {
        setIndex((prev) => (prev - 1 < 0 ? Xiaomi.length - 1 : prev - 1))
    }

    return (
        <section className="celulares-section">
            <div className="section-header">
                <span className="badge-premium">Exclusive Collection</span>
                <h2 className="titulo">Xiaomi Premium Series</h2>
                <p className="subtitulo">Diseño, potencia y tecnología de vanguardia.</p>
            </div>

            <div className="slider">
                <button className="btn left" onClick={prev} aria-label="Anterior">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                    </svg>
                </button>

                <div className="viewport">
                    <div
                        className="track"
                        style={{
                            transform: `translateX(-${index * 280}px)` // Ajustado para incluir el gap y el ancho de la tarjeta
                        }}
                    >
                        {lista.map((cel, i) => (
                            <div className="card" key={i}>
                                <div className="card-image-wrapper">
                                    <img src={cel.imagen} alt={cel.nombre} />
                                </div>
                                <div className="card-body">
                                    <span className="gama">{cel.gama}</span>
                                    <h3 className="card-title">{cel.nombre}</h3>
                                    <p className="precio">${cel.precio}</p>
                                    <button className="comprar">
                                        <span>Comprar Ahora</span>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14M12 5l7 7-7 7"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="btn right" onClick={next} aria-label="Siguiente">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6"/>
                    </svg>
                </button>
            </div>
        </section>
    )
}