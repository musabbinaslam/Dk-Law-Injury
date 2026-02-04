import { motion } from 'framer-motion'

const Disqualified = ({ onReset }) => {
    return (
        <motion.div
            className="step-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div style={{ textAlign: 'center' }}>
                <motion.div
                    style={{
                        fontSize: '4rem',
                        marginBottom: 'var(--spacing-lg)'
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                    ℹ️
                </motion.div>

                <motion.h2
                    className="step-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    style={{ color: 'var(--color-text-secondary)' }}
                >
                    No Califica En Este Momento
                </motion.h2>

                <motion.p
                    className="step-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    style={{
                        marginBottom: 'var(--spacing-xl)',
                        fontSize: '1.1rem'
                    }}
                >
                    Según sus respuestas, es posible que no califique para un reclamo en este momento.
                    Sin embargo, cada caso es único. Le recomendamos que nos contacte directamente
                    para discutir su situación.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    style={{
                        background: 'rgba(37, 99, 235, 0.1)',
                        padding: 'var(--spacing-lg)',
                        borderRadius: 'var(--radius-lg)',
                        marginBottom: 'var(--spacing-xl)'
                    }}
                >
                    <h3 style={{
                        fontSize: '1.25rem',
                        marginBottom: 'var(--spacing-sm)',
                        color: 'var(--color-blue-royal)'
                    }}>
                        ¿Aún Tiene Preguntas?
                    </h3>
                    <p style={{ marginBottom: 'var(--spacing-sm)' }}>
                        Llámenos para una consulta gratuita:
                    </p>
                    <a
                        href="tel:323-676-0909"
                        style={{
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            color: 'var(--color-blue-royal)',
                            textDecoration: 'none'
                        }}
                    >
                        323-676-0909
                    </a>
                </motion.div>

                <motion.button
                    className="btn btn-primary"
                    onClick={onReset}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    ← Comenzar de Nuevo
                </motion.button>
            </div>
        </motion.div>
    )
}

export default Disqualified
