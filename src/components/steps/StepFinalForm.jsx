import { useState } from 'react'
import { motion } from 'framer-motion'

const US_STATES = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

const StepFinalForm = ({ formData, onSubmit, onBack, isSubmitting }) => {
    const [localData, setLocalData] = useState({
        fullName: formData.fullName || '',
        email: formData.email || '',
        phone: formData.phone || '',
        state: formData.state || '',
        dateOfAccident: formData.dateOfAccident || '',
        description: formData.description || ''
    })

    const [errors, setErrors] = useState({})

    const validateForm = () => {
        const newErrors = {}

        if (!localData.fullName.trim()) {
            newErrors.fullName = 'El nombre completo es requerido'
        }

        if (!localData.email.trim()) {
            newErrors.email = 'El correo electrónico es requerido'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(localData.email)) {
            newErrors.email = 'Por favor ingrese un correo electrónico válido'
        }

        if (!localData.phone.trim()) {
            newErrors.phone = 'El número de teléfono es requerido'
        } else if (!/^\d{10}$/.test(localData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Por favor ingrese un número de teléfono válido de 10 dígitos'
        }

        if (!localData.state) {
            newErrors.state = 'Por favor seleccione su estado'
        }

        if (!localData.dateOfAccident) {
            newErrors.dateOfAccident = 'La fecha del accidente es requerida'
        }

        if (!localData.description.trim()) {
            newErrors.description = 'Por favor proporcione una descripción breve'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (validateForm()) {
            onSubmit(localData)
        }
    }

    const handleChange = (field, value) => {
        setLocalData(prev => ({ ...prev, [field]: value }))
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: null }))
        }
    }

    return (
        <div className="step-container">
            <motion.h2
                className="step-title"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                Enviar Su Reclamo
            </motion.h2>

            <motion.p
                className="step-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
            >
                Por favor proporcione su información de contacto para que podamos revisar su caso.
            </motion.p>

            <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <div className="form-group">
                    <label htmlFor="fullName" className="form-label">
                        Nombre Completo *
                    </label>
                    <input
                        id="fullName"
                        type="text"
                        className={`form-input ${errors.fullName ? 'error' : ''}`}
                        value={localData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="John Doe"
                    />
                    {errors.fullName && (
                        <div className="form-error">⚠ {errors.fullName}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="email" className="form-label">
                        Correo Electrónico *
                    </label>
                    <input
                        id="email"
                        type="email"
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        value={localData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="john@example.com"
                    />
                    {errors.email && (
                        <div className="form-error">⚠ {errors.email}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                        Número de Teléfono *
                    </label>
                    <input
                        id="phone"
                        type="tel"
                        className={`form-input ${errors.phone ? 'error' : ''}`}
                        value={localData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="(555) 123-4567"
                    />
                    {errors.phone && (
                        <div className="form-error">⚠ {errors.phone}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="state" className="form-label">
                        Estado *
                    </label>
                    <select
                        id="state"
                        className={`form-select ${errors.state ? 'error' : ''}`}
                        value={localData.state}
                        onChange={(e) => handleChange('state', e.target.value)}
                    >
                        <option value="">Seleccione su estado</option>
                        {US_STATES.map(state => (
                            <option key={state} value={state}>{state}</option>
                        ))}
                    </select>
                    {errors.state && (
                        <div className="form-error">⚠ {errors.state}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="dateOfAccident" className="form-label">
                        Fecha del Accidente *
                    </label>
                    <input
                        id="dateOfAccident"
                        type="date"
                        className={`form-input ${errors.dateOfAccident ? 'error' : ''}`}
                        value={localData.dateOfAccident}
                        onChange={(e) => handleChange('dateOfAccident', e.target.value)}
                        max={new Date().toISOString().split('T')[0]}
                    />
                    {errors.dateOfAccident && (
                        <div className="form-error">⚠ {errors.dateOfAccident}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="description" className="form-label">
                        Descripción Breve del Accidente *
                    </label>
                    <textarea
                        id="description"
                        className={`form-textarea ${errors.description ? 'error' : ''}`}
                        value={localData.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        placeholder="Por favor describa lo que sucedió..."
                        rows="4"
                    />
                    {errors.description && (
                        <div className="form-error">⚠ {errors.description}</div>
                    )}
                </div>

                <div className="button-group">
                    <button
                        type="button"
                        className="btn-back"
                        onClick={onBack}
                        disabled={isSubmitting}
                    >
                        ← Atrás
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <span className="spinner"></span>
                                Enviando...
                            </>
                        ) : (
                            'Enviar Reclamo'
                        )}
                    </button>
                </div>
            </motion.form>
        </div>
    )
}

export default StepFinalForm
