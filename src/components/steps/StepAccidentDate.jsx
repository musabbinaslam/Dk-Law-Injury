import { motion } from 'framer-motion'

const StepAccidentDate = ({ value, onNext, onBack }) => {
    const options = [
        { value: '0-3-months', label: '0-3 meses' },
        { value: '3-6-months', label: '3-6 meses' },
        { value: '6-12-months', label: '6-12 meses' },
        { value: 'more-than-year', label: 'Hace más de un año' }
    ]

    return (
        <div className="step-container">
            <motion.h2
                className="step-title"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                ¿Cuándo ocurrió el accidente?
            </motion.h2>

            <motion.p
                className="step-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
            >
                Necesitamos asegurarnos de que su reclamo esté dentro del plazo de prescripción.
            </motion.p>

            <div className="choice-grid">
                {options.map((option, index) => (
                    <motion.button
                        key={option.value}
                        className="choice-btn"
                        onClick={() => onNext(option.value)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                    >
                        <span>{option.label}</span>
                    </motion.button>
                ))}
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

export default StepAccidentDate
