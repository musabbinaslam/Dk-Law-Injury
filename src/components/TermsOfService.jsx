import { motion } from 'framer-motion'
import './LegalPage.css'

const TermsOfService = ({ onClose }) => {
    return (
        <motion.div
            className="legal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="legal-modal"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
            >
                <button className="close-btn" onClick={onClose}>×</button>
                <div className="legal-content">
                    <h1>Terms of Service</h1>
                    <p className="last-updated">Last updated: November 13, 2024</p>

                    <p>Terms of Service content will be added here.</p>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default TermsOfService
