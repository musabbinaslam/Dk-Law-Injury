import { motion } from 'framer-motion'

const Success = ({ onReset }) => {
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
                        width: '100px',
                        height: '100px',
                        margin: '0 auto var(--spacing-xl)',
                        background: 'var(--gradient-cta)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem'
                    }}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                    ✓
                </motion.div>

                <motion.h2
                    className="step-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    style={{ color: 'var(--color-success)' }}
                >
                    ¡Reclamoqué Enviado Exitosamente!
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
                    Gracias por enviar su recl amo. Nuestro equipo revisará su caso
                    y lo contactará dentro de 24 horas para discutir los próximos pasos.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    style={{
                        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))',
                        padding: 'var(--spacing-lg)',
                        borderRadius: 'var(--radius-lg)',
                        marginBottom: 'var(--spacing-xl)',
                        border: '2px solid rgba(16, 185, 129, 0.3)'
                    }}
                >
                    <h3 style={{
                        fontSize: '1.25rem',
                        marginBottom: 'var(--spacing-sm)',
                        color: 'var(--color-success)'
                    }}>
                        ¿Qué Sigue?
                    </h3>
                    <ul style={{
                        textAlign: 'left',
                        maxWidth: '500px',
                        margin: '0 auto',
                        listStyle: 'none',
                        padding: 0
                    }}>
                        <li style={{
                            marginBottom: 'var(--spacing-sm)',
                            paddingLeft: '1.5rem',
                            position: 'relative'
                        }}>
                            <span style={{
                                position: 'absolute',
                                left: 0,
                                color: 'var(--color-success)',
                                fontWeight: 'bold'
                            }}>1.</span>
                            Nuestro equipo revisará su caso dentro de 24 horas
                        </li>
                        <li style={{
                            marginBottom: 'var(--spacing-sm)',
                            paddingLeft: '1.5rem',
                            position: 'relative'
                        }}>
                            <span style={{
                                position: 'absolute',
                                left: 0,
                                color: 'var(--color-success)',
                                fontWeight: 'bold'
                            }}>2.</span>
                            Lo llamaremos para discutir sus opciones
                        </li>
                        <li style={{
                            paddingLeft: '1.5rem',
                            position: 'relative'
                        }}>
                            <span style={{
                                position: 'absolute',
                                left: 0,
                                color: 'var(--color-success)',
                                fontWeight: 'bold'
                            }}>3.</span>
                            Si califica, comenzaremos a trabajar en su caso inmediatamente
                        </li>
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    style={{ marginBottom: 'var(--spacing-lg)' }}
                >
                    <p style={{
                        fontSize: '0.95rem',
                        color: 'var(--color-text-secondary)',
                        marginBottom: 'var(--spacing-sm)'
                    }}>
                        ¿Necesita asistencia inmediata? Llámenos ahora:
                    </p>
                    <a
                        href="tel:323-676-0909"
                        style={{
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            color: 'var(--color-blue-royal)',
                            textDecoration: 'none',
                            display: 'inline-block',
                            marginBottom: 'var(--spacing-xl)'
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
                    transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Enviar Otro Reclamo
                </motion.button>
            </div>
        </motion.div>
    )
}

export default Success
