import { motion } from 'framer-motion'

const StepMedicalTreatment = ({ value, onNext, onBack }) => {
    return (
        <div className="step-container">
            <motion.h3
                className="step-title"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                ¿Recibió algún tratamiento médico para sus lesiones?
            </motion.h3>

            <motion.p
                className="step-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
            >
                Esto nos ayuda a entender la gravedad de sus lesiones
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

            <div className="button-group" style={{ marginTop: 'var(--spacing-lg)' }}>
                <button className="btn-back" onClick={onBack}>
                    Atrás
                </button>
            </div>
        </div>
    )
}

export default StepMedicalTreatment
