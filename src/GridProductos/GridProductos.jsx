import { productos } from "../Data/GridProductos"
import "./GridProductos.css"

export const GridProductos = () => {
    return (
        <section className="grid-productos">
            {productos.map(prod => (
                <div className="card" key={prod.id}>
                    <div className="card-image-wrapper">
                        <img src={prod.img} alt={prod.nombre} loading="lazy" />
                    </div>

                    <div className="overlay">
                        <span className="tag">Exclusive Collection</span>
                        <h2>{prod.nombre}</h2>
                        <button className="cta-button">
                            <span>Ver Producto</span>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        </button>
                    </div>
                </div>
            ))}
        </section>
    )
}