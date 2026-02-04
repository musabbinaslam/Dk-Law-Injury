import { motion } from 'framer-motion'

const StepInjured = ({ value, onNext, onBack }) => {
    return (
        <div className="step-container">
            <motion.h2
                className="step-title"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                ¿Usted o un ser querido resultaron lesionados?
            </motion.h2>

            <motion.p
                className="step-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
            >
                Se requiere una lesión personal para presentar un reclamo de compensación.
            </motion.p>

            <div className="choice-grid">
                <motion.button
                    className="choice-btn"
                    onClick={() => onNext('yes')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span>Sí</span>
                </motion.button>

                <motion.button
                    className="choice-btn"
                    onClick={() => onNext('no')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span>No</span>
                </motion.button>
            </div>

            <div className="button-group">
                <motion.button
                    className="btn-back"
                    onClick={onBack}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    ← Atrás
                </motion.button>
            </div>
        </div>
    )
}

export default StepInjured
