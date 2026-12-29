import { useEffect } from 'react'
import { m as motion } from 'framer-motion'
import { Mail, ShoppingCart, Gamepad2, Bug } from 'lucide-react'
import { AppIcon, Logo } from './bits.jsx'

export const SUPPORT_EMAIL = 'mdusa1104@gmail.com'
const UPDATED = '28 de diciembre de 2026'

function LegalLayout({ title, children }) {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="wrap legal">
        <a href="#/" className="legal-back">← Volver a BLOKKU</a>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 10 }}>
            <AppIcon size={54} />
            <Logo size={34} />
          </div>
          <h1 className="display legal-title">{title}</h1>
          <p className="legal-updated">Última actualización: {UPDATED}</p>
          <div className="legal-body">{children}</div>
        </motion.div>
        <footer style={{ padding: '40px 0 20px' }}>
          <a href="#/" className="legal-back">← Volver a BLOKKU</a>
        </footer>
      </div>
    </div>
  )
}

/* ═══ TÉRMINOS Y CONDICIONES ══════════════════════════════════════════════════ */
export function Terminos() {
  return (
    <LegalLayout title="TÉRMINOS Y CONDICIONES">
      <h3>1. Aceptación</h3>
      <p>
        Al descargar, instalar o usar <strong>Blokku</strong> (la "App"), operada por <strong>DUSA Solutions</strong>{' '}
        ("nosotros"), aceptas estos Términos y Condiciones. Si no estás de acuerdo, no uses la App.
      </p>

      <h3>2. Licencia de uso</h3>
      <p>
        Te otorgamos una licencia personal, limitada, no exclusiva e intransferible para usar la App con fines de
        entretenimiento. No puedes copiar, modificar, distribuir, vender, hacer ingeniería inversa ni explotar
        comercialmente la App o cualquiera de sus partes.
      </p>

      <h3>3. Compras dentro de la App</h3>
      <p>
        La App se puede jugar gratis: todos los modos y los poderes están disponibles sin pagar. Las compras son
        <strong> opcionales</strong> y las procesan Google Play (Android) o App Store (iPhone y iPad):
      </p>
      <ul>
        <li><strong>Sin Anuncios</strong> — pago único que quita la publicidad para siempre.</li>
        <li><strong>Paquetes de gemas (App 2.0 o posterior)</strong> — consumibles: se compran las veces que quieras y sirven para conseguir paquetes temáticos, artículos exclusivos, Bloques y protectores de racha en la tienda del juego.</li>
      </ul>
      <p>
        <strong>Bloques y gemas</strong> son monedas virtuales que solo funcionan dentro de Blokku: no son dinero, no
        se cambian por dinero ni se transfieren a otras personas. Los Bloques también se ganan jugando. Lo que compras
        con ellas es para uso personal dentro de la App, y siempre ves el contenido y el precio antes de confirmar: no
        vendemos premios al azar. No hay suscripciones. Los reembolsos se rigen por la política de Google Play o de
        Apple y por la ley aplicable; si se reembolsa una compra de gemas, podemos descontar esas gemas de tu saldo.
      </p>

      <h3>4. Progreso y datos de juego</h3>
      <p>
        El progreso se guarda en tu dispositivo y, si tienes cuenta del ranking, la App guarda además un respaldo
        en nuestro servidor (ver el Aviso de Privacidad) que puedes recuperar al reinstalar o, con un código de
        recuperación, en otro teléfono. Sin ese respaldo, desinstalar la App o borrar sus datos puede eliminar tu
        progreso de forma permanente. Las gemas y lo que compras con ellas quedan ligados a tu perfil de juego en nuestro servidor. La compra "Sin Anuncios" se puede recuperar con{' '}
        <em>"Restaurar compras"</em> en la pantalla Sin Ads de la App.
      </p>

      <h3>5. Conducta</h3>
      <p>
        No está permitido usar trampas, exploits, herramientas de automatización o modificaciones de la App, ni
        interferir con su funcionamiento. Podemos suspender el acceso a funciones en caso de abuso o fraude.
      </p>

      <h3>6. Propiedad intelectual</h3>
      <p>
        Blokku, su nombre, logotipos, diseño, arte, música y código son propiedad de DUSA Solutions y están
        protegidos por las leyes de propiedad intelectual. Todos los derechos reservados.
      </p>

      <h3>7. Anuncios</h3>
      <p>
        La versión gratuita muestra anuncios de terceros (Google AdMob). Los anuncios recompensados son siempre
        opcionales. Puedes quitar los anuncios con el pago único "Sin Anuncios".
      </p>

      <h3>8. Limitación de responsabilidad</h3>
      <p>
        La App se ofrece "tal cual", sin garantías de ningún tipo. En la máxima medida permitida por la ley, DUSA
        Solutions no será responsable por daños indirectos, pérdida de datos o de progreso, ni por interrupciones
        del servicio.
      </p>

      <h3>9. Cambios</h3>
      <p>
        Podemos actualizar estos términos y la App en cualquier momento. Los cambios relevantes se comunicarán
        dentro de la App o en esta página. El uso continuado tras un cambio implica su aceptación.
      </p>

      <h3>10. Ley aplicable y contacto</h3>
      <p>
        Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Cualquier duda:
        {' '}<a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalLayout>
  )
}

/* ═══ AVISO DE PRIVACIDAD ═════════════════════════════════════════════════════ */
export function Privacidad() {
  return (
    <LegalLayout title="AVISO DE PRIVACIDAD">
      <p>
        <strong>DUSA Solutions</strong> ("nosotros") es responsable del tratamiento de los datos personales
        recabados a través de la app <strong>Blokku</strong>, conforme a la Ley Federal de Protección de Datos
        Personales en Posesión de los Particulares (México) y, cuando aplique, el RGPD.
      </p>

      <h3>1. Datos que recopilamos</h3>
      <ul>
        <li><strong>Identificadores de dispositivo y publicidad</strong> (ej. Advertising ID) — usados por nuestros proveedores de anuncios y para prevenir fraude.</li>
        <li><strong>Datos de compras</strong> — Google Play, App Store y RevenueCat procesan tus compras; recibimos confirmaciones de transacción (producto, fecha, tienda, país de la tienda y precio), nunca datos de tarjetas. Si tienes cuenta del ranking (App 1.1.3 o posterior), ligamos tus compras a tu perfil de juego para poder restaurarlas y darte soporte: la App se identifica en RevenueCat con el identificador aleatorio de tu perfil, no con tu nombre ni tu correo. Sin cuenta, la compra sigue anónima. Si compras gemas, también guardamos en tu perfil de juego tu saldo, los movimientos de gemas y de Bloques y lo que consigues en la tienda.</li>
        <li><strong>Datos técnicos y de uso</strong> — modelo de dispositivo, versión del sistema, métricas de rendimiento y eventos de juego agregados.</li>
        <li><strong>Registros de fallos y diagnóstico</strong> — si la App se cierra por un error, se envía un informe técnico (qué falló, modelo y sistema del dispositivo) para poder corregirlo. No incluye datos personales.</li>
        <li><strong>Progreso de juego</strong> — se guarda en tu dispositivo.</li>
        <li><strong>Respaldo en la nube del progreso (App 2.0 o posterior)</strong> — si tienes cuenta del ranking, la App guarda en nuestro servidor una copia de tu progreso ligada a esa cuenta: nivel y XP, cosméticos ganados y equipados, logros, racha, récords, estadísticas de juego y ajustes visuales. Sirve para recuperarlo al reinstalar o al cambiar de teléfono con un código de recuperación (un solo uso, caduca en 24 horas; solo guardamos su huella cifrada, nunca el código). No incluye identificadores del dispositivo, saldo de monedas ni datos personales; el saldo y las compras se ligan al perfil por separado (ver «Datos de compras»).</li>
        <li><strong>Ranking (opcional)</strong> — si decides entrar al ranking, guardamos en nuestro servidor el apodo público que eliges, tus puntuaciones, la insignia y el título que muestras, un identificador aleatorio generado por la App y el país aproximado (deducido de la conexión, nunca por GPS). El ranking guarda tu plataforma, el modelo de tu teléfono, la versión de la App y cuántas partidas juegas. No pedimos correo, contraseña ni cuenta.</li>
        <li><strong>1 vs 1 y retos (opcional, App 2.0 o posterior)</strong> — si juegas un duelo o un reto, guardamos en nuestro servidor tus puntos, el resultado y la grabación de las jugadas de esa partida (el tablero, no audio ni video). Tu rival ve tu apodo, tu puntaje y tu tablero. Para completar duelos cuando no hay nadie en línea podemos usar partidas grabadas, siempre marcadas como «rival grabado».</li>
        <li><strong>Cumpleaños (opcional, App 2.0 o posterior)</strong> — si decides ponerlo, guardamos el día y el mes de tu cumpleaños (nunca el año), ligados a tu cuenta del ranking, solo para darte tu regalo de cumpleaños. No lo mostramos a otros jugadores: ese día solo aparece un 🎂 junto a tu apodo en el ranking. Puedes quitarlo cuando quieras en Perfil › Mi cumpleaños; «Eliminar mis datos» también lo borra.</li>
        <li><strong>Códigos canjeados con el ranking (App 1.1.2 o posterior)</strong> — si canjeas un código (de una promoción, un sorteo o un sticker) y usas el ranking, el canje queda asociado a tu apodo del ranking, junto con la plataforma, la versión de la App y la hora. Sirve para evitar abusos y medir qué promociones funcionan. Si no usas el ranking, el canje sigue siendo anónimo. «Eliminar mis datos» quita esa asociación.</li>
        <li><strong>Estadísticas anónimas de uso</strong> — una vez al día la App envía un resumen: qué día la abriste, cuántas partidas jugaste por modo, plataforma, versión de la App y país aproximado (deducido de la conexión). Va con un número aleatorio de esa instalación que se transforma (hash) antes de salir del teléfono; no incluye apodo, cuentas ni identificadores del dispositivo, y no guardamos la IP. Puedes apagarlo en Ajustes › Datos y privacidad («Enviar estadísticas anónimas»); «Eliminar mis datos» cambia ese número.</li>
        <li><strong>Códigos canjeados</strong> — contamos cuántas veces se usa cada código (sin saber quién lo usó).</li>
      </ul>
      <p>No recopilamos tu nombre real, dirección, contactos ni ubicación precisa.</p>

      <h3>2. Finalidades</h3>
      <ul>
        <li>Operar el juego y entregar tus compras.</li>
        <li>Mostrar el ranking mundial y por país.</li>
        <li>Mostrar anuncios (versión gratuita) y medir su rendimiento.</li>
        <li>Prevenir fraude y abuso.</li>
        <li>Mejorar la App con métricas agregadas (cuánta gente juega, cuántos vuelven y cuánto juegan).</li>
      </ul>

      <h3>3. Terceros que tratan datos</h3>
      <ul>
        <li><strong>Google AdMob</strong> (anuncios) — <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad</a></li>
        <li><strong>Google Play Billing / Play Games Services</strong> — <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad</a></li>
        <li><strong>RevenueCat</strong> (gestión de compras) — <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad</a></li>
        <li><strong>Supabase</strong> (servidor del ranking, duelos, tienda, eventos, registro de errores y estadísticas anónimas de uso) — <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad</a></li>
        <li><strong>Firebase Crashlytics</strong> (informes de fallos) — <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">privacidad y seguridad en Firebase</a></li>
      </ul>

      <h3>4. Consentimiento de anuncios</h3>
      <p>
        Donde la ley lo exige (p. ej. Espacio Económico Europeo), la App muestra un mensaje de consentimiento para
        anuncios personalizados. Puedes cambiar tu elección en Ajustes de la App, o limitar la personalización desde
        los ajustes de publicidad de tu dispositivo (restablecer/eliminar Advertising ID).
      </p>

      <h3>5. Menores</h3>
      <p>
        Blokku es apto para todas las edades y no está dirigida a recopilar información personal de menores. No
        recopilamos conscientemente datos personales de menores de 13 años.
      </p>

      <h3>6. Conservación y seguridad</h3>
      <p>
        Conservamos los datos de transacciones el tiempo requerido por obligaciones legales y de facturación. Los
        datos técnicos se conservan en forma agregada; las estadísticas anónimas de uso se borran a los 400 días. Los datos del ranking y el respaldo en la nube del progreso se guardan mientras participes y se
        borran al usar «Eliminar mis datos» en la App o al pedirlo por correo. Aplicamos medidas de seguridad administrativas y técnicas
        razonables para protegerlos.
      </p>

      <h3>7. Tus derechos (ARCO)</h3>
      <p>
        Puedes ejercer tus derechos de Acceso, Rectificación, Cancelación y Oposición, así como revocar tu
        consentimiento, escribiendo a <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Responderemos en los
        plazos que marca la ley.
      </p>

      <h3>8. Cambios a este aviso</h3>
      <p>
        Cualquier cambio se publicará en esta página con su fecha de actualización. Te recomendamos revisarla
        periódicamente.
      </p>
    </LegalLayout>
  )
}

/* ═══ ELIMINACIÓN DE DATOS ════════════════════════════════════════════════════ */
// Google Play exige una ruta para solicitar el borrado de datos que funcione
// SIN tener la app instalada. De ahí que esta página exista y se enlace desde
// la ficha de la tienda.
export function EliminarDatos() {
  return (
    <LegalLayout title="ELIMINAR MIS DATOS">
      <p>
        Blokku <strong>no tiene cuentas de usuario</strong>: no hay registro, correo ni contraseña. Tu progreso
        (puntuación, récord, nivel, logros y cosméticos) se guarda <strong>en tu dispositivo</strong>. Si entraste al
        ranking, tu apodo, tus puntuaciones y el respaldo de tu progreso también están en nuestro servidor.
      </p>

      <h3><Gamepad2 size={18} /> Borrar desde la app</h3>
      <p>Es inmediato y no requiere pedirnos nada:</p>
      <ol>
        <li>Abre Blokku y entra a <strong>Ajustes</strong> (el engrane del menú).</li>
        <li>Baja hasta <strong>Datos y privacidad</strong>.</li>
        <li>Toca <strong>Eliminar mis datos</strong> y confirma.</li>
      </ol>
      <p>
        Eso borra de forma permanente todo tu progreso local, el estado de la compra en ese dispositivo y tus datos
        del ranking, tus duelos, tu saldo de Bloques y gemas y el respaldo de tu progreso en nuestro servidor.
        <strong> No se puede deshacer.</strong>
      </p>

      <h3><Mail size={18} /> Solicitarlo por correo</h3>
      <p>
        Si ya desinstalaste la app o quieres que borremos los datos que están fuera de tu dispositivo, escríbenos a{' '}
        <a href={`mailto:${SUPPORT_EMAIL}?subject=Eliminar%20mis%20datos%20-%20Blokku`}>{SUPPORT_EMAIL}</a> desde el
        correo asociado a tus compras o indícanos tu apodo del ranking. Respondemos en un plazo máximo de <strong>30 días</strong>.
      </p>

      <h3><ShoppingCart size={18} /> Qué pasa con tu compra</h3>
      <ul>
        <li>
          <strong>Sin Anuncios</strong> es un pago único ligado a tu cuenta de Google Play o de App Store. Borrar tus
          datos <strong>no la reembolsa</strong>, y puedes recuperarla con "Restaurar compras" si reinstalas.
        </li>
        <li>
          <strong>Gemas:</strong> si borras tus datos pierdes las gemas que no hayas usado y lo que conseguiste con
          ellas. <strong>No se pueden recuperar</strong> ni se reembolsan por ese motivo. Úsalas antes de borrar.
        </li>
        <li>
          Los reembolsos los gestiona{' '}
          <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play</a> o{' '}
          <a href="https://support.apple.com/es-mx/118223" target="_blank" rel="noopener noreferrer">Apple</a>, según dónde compraste,
          no nosotros.
        </li>
        <li>
          El identificador que RevenueCat asocia a tu compra (anónimo, o el de tu perfil de juego desde la App 1.1.3) se
          desvincula de tu perfil con «Eliminar mis datos» y se elimina en RevenueCat si lo pides por correo; la compra sigue
          siendo tuya y se recupera con <em>"Restaurar compras"</em>.
        </li>
      </ul>

      <h3><Bug size={18} /> Datos que gestionan terceros</h3>
      <ul>
        <li>
          <strong>Google Play Games:</strong> si iniciaste sesión, tu perfil y partidas en la nube los administra Google
          desde tu{' '}
          <a href="https://myaccount.google.com/" target="_blank" rel="noopener noreferrer">Cuenta de Google</a>.
        </li>
        <li>
          <strong>Identificador de publicidad:</strong> puedes restablecerlo o borrarlo en los ajustes de Android,
          en Privacidad → Anuncios.
        </li>
        <li>
          Google Play conserva los registros mínimos de transacción que le exige la ley fiscal, aunque borres el resto.
        </li>
      </ul>
    </LegalLayout>
  )
}

/* ═══ SOPORTE ═════════════════════════════════════════════════════════════════ */
export function Soporte() {
  return (
    <LegalLayout title="SOPORTE">
      <p>¿Algo no funciona o tienes una idea para mejorar Blokku? Estamos para ayudarte.</p>

      <h3><Mail size={18} /> Contacto</h3>
      <p>
        Escríbenos a <a href={`mailto:${SUPPORT_EMAIL}?subject=Soporte%20Blokku`}>{SUPPORT_EMAIL}</a> y te
        respondemos normalmente en <strong>24–48 horas hábiles</strong>. Para ayudarte más rápido incluye:
      </p>
      <ul>
        <li>Modelo de tu teléfono y versión de Android o iOS.</li>
        <li>Qué pasó y qué esperabas que pasara.</li>
        <li>Una captura o video si es posible.</li>
      </ul>

      <h3><ShoppingCart size={18} /> Problemas con compras</h3>
      <ul>
        <li><strong>No aparece «Sin Anuncios»:</strong> abre <em>Sin Ads</em> en el menú y toca <em>"Restaurar compras"</em>. Si no aparece, espera unos minutos y reinicia la App.</li>
        <li><strong>No llegaron mis gemas:</strong> necesitan internet y suelen tardar unos segundos. Cierra y abre la App; si no aparecen, escríbenos con tu apodo y el recibo de la compra. Las gemas no usan "Restaurar compras".</li>
        <li><strong>Reembolsos:</strong> se piden a <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play</a> o a <a href="https://support.apple.com/es-mx/118223" target="_blank" rel="noopener noreferrer">Apple</a>, según dónde compraste.</li>
      </ul>

      <h3><Gamepad2 size={18} /> Preguntas frecuentes</h3>
      <ul>
        <li><strong>¿Perdí mi progreso al cambiar de teléfono?</strong> Desde la versión 2.0, no: en el teléfono anterior ve a Perfil › «Respaldo de tu progreso» › «Generar código» y escribe ese código en el teléfono nuevo (sirve de Android a iPhone y al revés). Si reinstalas en el mismo teléfono, la App te ofrece restaurar tu progreso sola. Tus gemas y lo que compraste con ellas van con ese código. «Sin Anuncios» se restaura con la misma cuenta de Google o de Apple.</li>
        <li><strong>¿El juego necesita internet?</strong> No — solo para anuncios, compras, el ranking y los eventos de temporada.</li>
        <li><strong>¿Cómo activo el modo para daltonismo?</strong> Ajustes (engrane en el menú) → <em>Símbolos en las gemas</em>.</li>
      </ul>

      <h3><Bug size={18} /> Reportar un bug</h3>
      <p>
        Mándanos el reporte por correo con el asunto <em>"Bug"</em>. Los bugs confirmados suelen corregirse en la
        siguiente actualización.
      </p>
    </LegalLayout>
  )
}
