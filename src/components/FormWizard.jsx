import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProgressBar from './ProgressBar'
import StepInvolvedInAccident from './steps/StepInvolvedInAccident'
import StepAccidentDate from './steps/StepAccidentDate'
import StepInjured from './steps/StepInjured'
import StepMedicalTreatment from './steps/StepMedicalTreatment'
import StepAtFault from './steps/StepAtFault'
import StepHasLawyer from './steps/StepHasLawyer'
import StepFinalForm from './steps/StepFinalForm'
import Disqualified from './steps/Disqualified'
import Success from './steps/Success'
import './FormWizard.css'

const WEBHOOK_URL = 'https://services.leadconnectorhq.com/hooks/OEvyZgDZMvPWYEYrBTxR/webhook-trigger/fe63fbb0-aa8c-4bfd-b462-9dceee076fd7'

const FormWizard = () => {
    const [currentStep, setCurrentStep] = useState(1)
    const [formData, setFormData] = useState({
        involvedInAccident: null,
        accidentDate: null,
        wasInjured: null,
        hadMedicalTreatment: null,
        wasAtFault: null,
        hasLawyer: null,
        fullName: '',
        email: '',
        phone: '',
        state: '',
        dateOfAccident: '',
        description: ''
    })
    const [isDisqualified, setIsDisqualified] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const updateFormData = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const nextStep = () => setCurrentStep(prev => prev + 1)
    const prevStep = () => setCurrentStep(prev => prev - 1)

    const handleDisqualify = () => {
        setIsDisqualified(true)
    }

    const handleReset = () => {
        setCurrentStep(1)
        setFormData({
            involvedInAccident: null,
            accidentDate: null,
            wasInjured: null,
            hadMedicalTreatment: null,
            wasAtFault: null,
            hasLawyer: null,
            fullName: '',
            email: '',
            phone: '',
            state: '',
            dateOfAccident: '',
            description: ''
        })
        setIsDisqualified(false)
        setIsSuccess(false)
    }

    const handleSubmit = async (finalFormData) => {
        setIsSubmitting(true)

        const submissionData = {
            ...formData,
            ...finalFormData,
            submittedAt: new Date().toISOString()
        }

        try {
            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submissionData),
            })

            if (response.ok) {
                setIsSuccess(true)
            } else {
                throw new Error('Submission failed')
            }
        } catch (error) {
            console.error('Error submitting form:', error)
            alert('There was an error submitting your information. Please try again or call us directly.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const getTotalSteps = () => 7

    const renderStep = () => {
        if (isDisqualified) {
            return <Disqualified onReset={handleReset} />
        }

        if (isSuccess) {
            return <Success onReset={handleReset} />
        }

        switch (currentStep) {
            case 1:
                return (
                    <StepInvolvedInAccident
                        value={formData.involvedInAccident}
                        onNext={(value) => {
                            updateFormData('involvedInAccident', value)
                            if (value === 'no') {
                                handleDisqualify()
                            } else {
                                nextStep()
                            }
                        }}
                    />
                )
            case 2:
                return (
                    <StepAccidentDate
                        value={formData.accidentDate}
                        onNext={(value) => {
                            updateFormData('accidentDate', value)
                            if (value === 'more-than-year') {
                                handleDisqualify()
                            } else {
                                nextStep()
                            }
                        }}
                        onBack={prevStep}
                    />
                )
            case 3:
                return (
                    <StepInjured
                        value={formData.wasInjured}
                        onNext={(value) => {
                            updateFormData('wasInjured', value)
                            if (value === 'no') {
                                handleDisqualify()
                            } else {
                                nextStep()
                            }
                        }}
                        onBack={prevStep}
                    />
                )
            case 4:
                return (
                    <StepMedicalTreatment
                        value={formData.hadMedicalTreatment}
                        onNext={(value) => {
                            updateFormData('hadMedicalTreatment', value)
                            // Continue regardless of answer
                            nextStep()
                        }}
                        onBack={prevStep}
                    />
                )
            case 5:
                return (
                    <StepAtFault
                        value={formData.wasAtFault}
                        onNext={(value) => {
                            updateFormData('wasAtFault', value)
                            if (value === 'yes') {
                                handleDisqualify()
                            } else {
                                nextStep()
                            }
                        }}
                        onBack={prevStep}
                    />
                )
            case 6:
                return (
                    <StepHasLawyer
                        value={formData.hasLawyer}
                        onNext={(value) => {
                            updateFormData('hasLawyer', value)
                            // Continue regardless of answer
                            nextStep()
                        }}
                        onBack={prevStep}
                    />
                )
            case 7:
                return (
                    <StepFinalForm
                        formData={formData}
                        onSubmit={handleSubmit}
                        onBack={prevStep}
                        isSubmitting={isSubmitting}
                    />
                )
            default:
                return null
        }
    }

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            x: direction > 0 ? -300 : 300,
            opacity: 0
        })
    }

    return (
        <div className="container">
            <div className="form-wizard">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="form-header"
                >
                    <h2 className="form-header-title">Verifique Si Califica</h2>
                    <p className="form-header-subtitle">Responda algunas preguntas rápidas para ver si es elegible para compensación</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="glass-card wizard-card"
                >
                    {!isDisqualified && !isSuccess && (
                        <ProgressBar
                            currentStep={currentStep}
                            totalSteps={getTotalSteps()}
                        />
                    )}

                    <AnimatePresence mode="wait" custom={1}>
                        <motion.div
                            key={currentStep}
                            custom={1}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 }
                            }}
                        >
                            {renderStep()}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    )
}

export default FormWizard
