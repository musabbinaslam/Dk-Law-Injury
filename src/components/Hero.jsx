import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
    return (
        <div className="hero-container">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="hero-content"
            >
                <motion.div
                    className="hero-badge"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                >
                    Publicidad. No somos un bufete de abogados.
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    ¿Estuvo en un accidente automovilístico? Podríamos ayudarle a explorar sus opciones.
                </motion.h1>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    Cada año, miles de personas resultan heridas en accidentes de tráfico. Si usted o alguien cercano ha sido afectado, es importante conocer las opciones disponibles. Complete este breve formulario para que podamos comunicarnos con usted.
                </motion.p>

                <motion.div
                    className="hero-features"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    <div className="feature-item">
                        <div className="feature-icon">✓</div>
                        <span>Respuesta Rápida</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">✓</div>
                        <span>Sin Compromiso</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">✓</div>
                        <span>Disponible 24/7</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default Hero
