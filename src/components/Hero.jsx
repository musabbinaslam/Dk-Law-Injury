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
                    DK Law Injury, Accident
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    Grandes indemnizaciones en efectivo por accidentes automovilísticos de cualquier tipo
                </motion.h1>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    En Estados Unidos, cientos de personas resultan heridas en accidentes cada día, y la mayoría sufren lesiones graves que merecen una indemnización. Las compañías de seguros saben esto e intentan resolver las reclamaciones rápidamente y al menor costo posible, empleando a sus propios expertos legales. Por eso, contar con un abogado especializado en lesiones personales de su lado es esencial en todos los casos de accidentes hoy en día.
                </motion.p>

                <motion.div
                    className="hero-features"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    <div className="feature-item">
                        <div className="feature-icon">✓</div>
                        <span>Millones Recuperados</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">✓</div>
                        <span>Sin Ganar, Sin Cobrar</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">✓</div>
                        <span>Soporte 24/7</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default Hero
