import { useEffect } from 'react'
import './Footer.css'

const Footer = () => {
    useEffect(() => {
        // Meta Pixel Code
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ?
                    n.callMethod.apply(n, arguments) : n.queue.push(arguments)
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s)
        }(window, document, 'script',
            'https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', '1198691375311143');
        window.fbq('track', 'PageView');
    }, [])

    return (
        <footer className="footer">
            <div className="footer-content">
                <p className="footer-disclaimer">
                    Al enviar este formulario, usted acepta explícitamente ser contactado por Case Settlement a través de varios métodos, incluyendo mensajes SMS, llamadas telefónicas y correos electrónicos. Usted consciente, voluntaria y expresamente consiente el uso de tecnología automatizada, como un sistema automático de marcación telefónica, mensajes SMS/MMS, voz generada IA y mensajes de voz pregrabados o artificiales. Estas comunicaciones pueden incluir mensajes de nuestros socios de marketing, bufetes de abogados y proveedores terceros. Si está en una lista de "no llamar", enviar este formulario constituye su consentimiento para ser contactado. Las comunicaciones pueden realizarse fuera del horario comercial normal. No es necesario contratar a un abogado para esta interacción. Enviar este formulario no crea una relación abogado-cliente. Pueden aplicarse tarifas de mensajes y datos a los mensajes SMS. Su información personal se mantendrá segura y no se venderá a terceros. Para dejar de recibir comunicaciones, simplemente responda "STOP" a nuestros mensajes SMS o siga las instrucciones para darse de baja en nuestros correos electrónicos.
                </p>

                <div className="footer-links">
                    <a href="/privacy-policy.html" target="_blank" rel="noopener noreferrer" className="footer-link">Política de Privacidad</a>
                    <span className="footer-separator">|</span>
                    <a href="/disclaimer.html" target="_blank" rel="noopener noreferrer" className="footer-link">Descargo de Responsabilidad</a>
                    <span className="footer-separator">|</span>
                    <a href="/terms.html" target="_blank" rel="noopener noreferrer" className="footer-link">Términos de Servicio</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
