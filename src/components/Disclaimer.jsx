import { motion } from 'framer-motion'
import './LegalPage.css'

const Disclaimer = ({ onClose }) => {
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
                    <h1>Disclaimer</h1>

                    <section className="disclaimer-section">
                        <h3>General</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. PRIOR RESULTS DO NOT GUARANTEE A SIMILAR OUTCOME. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>

                    <section className="disclaimer-section">
                        <h3>Employee Video (Non-Attorney)</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. INDIVIDUAL DEPICTED IS NON-ATTORNEY. PRIOR RESULTS DO NOT GUARANTEE A SIMILAR OUTCOME. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>

                    <section className="disclaimer-section">
                        <h3>Professional Models</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. THE INDIVIDUALS DEPICTED ARE PAID PROFESSIONAL MODELS AND DO NOT REPRESENT ACTUAL CLIENTS OF THIS FIRM. PRIOR RESULTS DO NOT GUARANTEE A SIMILAR OUTCOME. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>

                    <section className="disclaimer-section">
                        <h3>AI Model</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. THE INDIVIDUALS DEPICTED ARE COMPUTER-GENERATED MODELS AND DO NOT REPRESENT ACTUAL CLIENTS OF THIS FIRM. PRIOR RESULTS DO NOT GUARANTEE A SIMILAR OUTCOME. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>

                    <section className="disclaimer-section">
                        <h3>Car Accident Scene/Dramatization</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. VISUAL DEPICTIONS OF SOME EVENTS ARE DRAMATIZATIONS. PRIOR RESULTS DO NOT GUARANTEE A SIMILAR OUTCOME. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>

                    <section className="disclaimer-section">
                        <h3>Car Accident Scenes with Models</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. DRAMATIZATION; SOME INDIVIDUALS DEPICTED ARE PAID PROFESSIONAL MODELS AND DO NOT REPRESENT ACTUAL CLIENTS OF THIS FIRM. PRIOR RESULTS DO NOT GUARANTEE A SIMILAR OUTCOME. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>

                    <section className="disclaimer-section">
                        <h3>Settlement Amount Disclaimer (w/ outside firm)</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. SOME SETTLEMENTS AND VERDICTS WERE ACHIEVED THROUGH COLLABORATION WITH OUTSIDE ATTORNEYS AND PARTNER LAW FIRMS. NO GUARANTEE OF OUTCOME. RESULTS DEPEND ON UNIQUE FACTS AND THE APPLICABLE LAW OF EACH CASE. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>

                    <section className="disclaimer-section">
                        <h3>Voiceover</h3>
                        <p>ADVERTISEMENT. DK LAW – INJURY, ACCIDENT, AND MORE, PC, IS A PERSONAL INJURY LAW FIRM, LICENSED IN CALIFORNIA. VOICEOVER IS DONE BY A PAID PROFESSIONAL SPOKESPERSON. PRIOR RESULTS DO NOT GUARANTEE A SIMILAR OUTCOME. OFFICE LOCATIONS AND ADDITIONAL INFORMATION CAN BE FOUND ON WWW.DKLAW.COM.</p>
                    </section>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default Disclaimer
