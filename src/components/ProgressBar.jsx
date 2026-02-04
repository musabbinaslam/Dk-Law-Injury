import { motion } from 'framer-motion'

const ProgressBar = ({ currentStep, totalSteps }) => {
    const progress = (currentStep / totalSteps) * 100

    return (
        <div className="progress-container">
            <div className="progress-text">
                Step {currentStep} of {totalSteps}
            </div>
            <div className="progress-bar">
                <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            </div>
        </div>
    )
}

export default ProgressBar
