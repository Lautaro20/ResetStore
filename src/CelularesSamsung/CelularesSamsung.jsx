import { useEffect, useState } from "react"
import { Samsung } from "../Data/CelularesSamsung"
import "./CelularesSamsung.css"

export const CelularesSamsung = () => {
    const lista = [...Samsung, ...Samsung]

    const [index, setIndex] = useState(0)

    useEffect(() => {
        const intervalo = setInterval(() => {
            setIndex((prev) => prev + 1)
        }, 2500)

        return () => clearInterval(intervalo)
    }, [])

    useEffect(() => {
        if (index >= Samsung.length) {
            setTimeout(() => {
                setIndex(0)
            }, 600)
        }
    }, [index])

    const next = () => {
        setIndex((prev) => prev + 1)
    }

    const prev = () => {
        setIndex((prev) => (prev - 1 < 0 ? Samsung.length - 1 : prev - 1))
    }

    return (
        <section className="celulares-section">
            <div className="section-header">
                <span className="badge-premium">Samsung Collection</span>
                <h2 className="titulo">Samsung Galaxy Series</h2>
                <p className="subtitulo">Innovación, potencia y diseño premium.</p>
            </div>

            <div className="slider">
                <button className="btn left" onClick={prev}>
                    <svg width="20" height="20" viewBox="0 0 24 24">
                        <path d="m15 18-6-6 6-6"/>
                    </svg>
                </button>

                <div className="viewport">
                    <div
                        className="track"
                        style={{
                            transform: `translateX(-${index * 280}px)`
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
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="btn right" onClick={next}>
                    <svg width="20" height="20" viewBox="0 0 24 24">
                        <path d="m9 18 6-6-6-6"/>
                    </svg>
                </button>
            </div>
        </section>
    )
}