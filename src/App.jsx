import { motion } from 'framer-motion'
import Hero from './components/Hero'
import FormWizard from './components/FormWizard'
import Footer from './components/Footer'
import './App.css'

function App() {
    return (
        <div className="App">
            <div className="split-layout">
                <Hero />
                <div className="form-section">
                    <FormWizard />
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default App

