/* Contenido del temario. Fuentes:
   - MC: Manual del Conductor, Policía Caminera de Córdoba (versión 2014, 42 págs.)
   - GBC: Guía del Buen Conductor, Municipalidad de Córdoba (Ord. 9.981 y Dec. 511/99)
   - ICC: Material teórico del Instituto Conducción Consciente (Río Cuarto)
   - Ley 24.449: Ley Nacional de Tránsito (a la que adhiere Córdoba, Ley provincial 8.560) */
window.TEMARIO = [
{
  id: "tramite", icon: "🪪", title: "El trámite y el examen",
  src: "Manual del Conductor, cap. VII (7.5) · Conducción Consciente · Guía de Trámites de la Municipalidad de Córdoba (2026)",
  html: `
<p>Para sacar la licencia por primera vez tenés que pasar por varias etapas. Todas son <strong>obligatorias</strong> y las evaluaciones son <strong>eliminatorias</strong>: si no aprobás una, no seguís.</p>
<ol>
  <li><strong>Curso teórico-práctico de Educación para la Seguridad Vial.</strong> Obligatorio para todos los que piden la licencia por primera vez. Prepara para los exámenes siguientes.</li>
  <li><strong>Examen médico psicofísico.</strong> Obligatorio antes de obtener <em>o renovar</em> la licencia, sin excepciones. Hay que llevar DNI, <span class="key">constancia de grupo y factor sanguíneo</span> firmada por un médico y el Formulario Único de Seguimiento del Trámite (con la asistencia al curso y la <strong>declaración jurada</strong> de afecciones completa y firmada).
    <ul><li>Evalúa: <strong>aptitud física</strong> (sistema locomotor, nervioso y muscular, cardiovascular, renal, respiratorio, trastornos hematológicos y enfermedades metabólicas o endocrinas), <strong>aptitud visual</strong>, <strong>aptitud auditiva</strong> y <strong>aptitud psíquica</strong>.</li></ul></li>
  <li><strong>Examen teórico</strong> (obligatorio y eliminatorio). Evalúa conocimientos de <span class="key">Educación Ética y Ciudadana, Conducción, Señalamiento y Legislación</span>.</li>
  <li><strong>Examen teórico-práctico sobre detección de fallas</strong> de los elementos de seguridad del vehículo y de las funciones del equipamiento e instrumental.</li>
  <li><strong>Examen práctico de idoneidad conductiva</strong>: comprueba que sabés manejar el tipo de vehículo de la clase que pedís.</li>
</ol>
<div class="callout tip"><b>Dato de Conducción Consciente</b><p>Recomiendan rendir el teórico <em>antes</em> de empezar las clases prácticas. En su simulador piden <strong>90% de aciertos</strong> para aprobar, y las respuestas en blanco cuentan como incorrectas.</p></div>
<h3>En la Ciudad de Córdoba (Guía de Trámites oficial, 2026)</h3>
<p>La Municipalidad publica el paso a paso en su <a href="https://guiadetramites.cordoba.gob.ar" target="_blank" rel="noopener">Guía de Trámites</a>. Lo más importante:</p>
<ul>
  <li><strong>La primera licencia es siempre presencial.</strong> Para la clase A (motos) son <span class="key">3 etapas con turno</span>: (1) curso presencial, obligatorio y <strong>gratuito</strong> en el Centro de Capacitación de Tránsito (también hay cupos sin turno a las 8:00 lunes, miércoles y viernes), (2) examen teórico más examen médico y (3) examen práctico.</li>
  <li>Las clases <strong>B y F</strong> por primera vez también son presenciales. Lo mismo si tu licencia está <span class="key">vencida hace más de 2 años</span> o es de otra localidad y no es nacional.</li>
  <li><strong>Renovación digital</strong> (A, B y F) en <a href="https://cordoba.gob.ar/mi-licencia-digital/" target="_blank" rel="noopener">Mi Licencia Digital</a>: se hace 100% online desde <span class="key">6 meses antes</span> del vencimiento hasta 1 año después, siempre que no hayas iniciado otro trámite de licencia en un CPC en los últimos 6 meses.</li>
  <li><strong>Duplicado digital</strong> por pérdida o robo, y cambio de datos si hacés el trámite dentro de los <span class="key">90 días</span> del cambio de DNI.</li>
  <li><strong>Cambio de domicilio:</strong> hay que hacer el canje dentro de los <span class="key">90 días</span>.</li>
  <li><strong>Ampliar a moto</strong> (si ya tenés otra clase): edad mínima 21 y máxima 69 años.</li>
  <li><strong>Profesionales D:</strong> D1 hasta 8 plazas, D2 de más de 8 hasta 20 y D3 de más de 20. Las clases C, E y G por primera vez también se tramitan presencialmente.</li>
</ul>
<div class="callout warn"><b>Antes de sacar turno</b><p>Requisitos, costos y horarios cambian. Confirmá todo en la Guía de Trámites el mismo día que pedís el turno.</p></div>
<h3>Permiso de aprendizaje</h3>
<p>Según el material de Conducción Consciente, para practicar en la calle se tramita un permiso de aprendizaje (clases A, B y C), hasta <span class="key">12 meses antes</span> de la edad mínima, con el teórico y el psicofísico aprobados. El <strong>tutor</strong> debe tener licencia (clase B como mínimo) y es responsable de las faltas. El auto lleva el cartel de <strong>APRENDIZ</strong>: letra <span class="key">A blanca sobre fondo azul</span>.</p>
<h3>Documentación para circular</h3>
<ul>
  <li>Licencia de conducir vigente (y <strong>firmada</strong> por el titular).</li>
  <li>DNI.</li>
  <li>Cédula de identificación del vehículo (tarjeta verde) o cédula de autorizado (tarjeta azul).</li>
  <li>Comprobante de <strong>seguro obligatorio</strong> vigente (póliza y último recibo de pago).</li>
  <li>Revisión técnica (ITV / VTV / RTO) vigente, si corresponde.</li>
  <li>Patente al día. Si el auto tiene GNC: documentación habilitante y tarjeta de revisión anual.</li>
</ul>
<p class="muted">La libreta de salud <strong>no</strong> es un documento exigible para circular (pregunta típica de la Guía del Buen Conductor).</p>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Exámenes: psicofísico → teórico → detección de fallas → práctico.</li>
<li>El teórico abarca: ética y ciudadanía, conducción, señalamiento y legislación.</li>
<li>En Córdoba Capital la primera licencia es presencial; la renovación puede ser digital (6 meses antes a 1 año después del vencimiento).</li>
</ul></div>`
},
{
  id: "vigente", icon: "🆕", title: "Normativa vigente (Córdoba y Nación)",
  src: "Ley Nacional 27.714 · Ley Provincial 10.181 · Ley Provincial 8.560 (reforma 2026) · Decreto Nacional 196/2025 · Municipalidad de Córdoba (Guía de Estudio 2026) · Policía Caminera",
  html: `
<p>El manual de la Caminera es de 2014. Desde entonces cambiaron varias reglas importantes. <strong>Si una cifra de este tema contradice al manual, vale la de este tema.</strong></p>

<h3>Alcohol cero</h3>
<div class="table-wrap"><table>
<tr><th>Norma</th><th>Qué dice</th></tr>
<tr><td><strong>Ley Provincial 10.181</strong> (Córdoba, vigente desde el 10/03/2014)</td><td>Modificó el art. 41 de la Ley 8.560: prohibido circular con una alcoholemia <span class="key">superior a 0 g/l</span>, con <strong>cualquier vehículo</strong>, por las vías de la ley provincial (rutas provinciales y nacionales dentro de Córdoba; en Capital, por ejemplo, la Circunvalación). También prohíbe conducir tras consumir estupefacientes, psicotrópicos o estimulantes.</td></tr>
<tr><td><strong>Ley Nacional 27.714</strong> (Boletín Oficial 03/05/2023)</td><td>Cambió el art. 48 inc. a de la Ley 24.449: prohibido conducir <strong>cualquier tipo de vehículo</strong> con alcoholemia <span class="key">superior a 0 mg por litro de sangre</span>.</td></tr>
</table></div>
<p><strong>Sanciones en Córdoba (Ley 10.181, art. 121 de la Ley 8.560)</strong>: además de la multa, retención preventiva de la licencia en el control e inhabilitación que fija el juez:</p>
<div class="table-wrap"><table>
<tr><th>Alcoholemia</th><th>Inhabilitación</th></tr>
<tr><td>Hasta 0,4 g/l</td><td>hasta <span class="key">3 meses</span></td></tr>
<tr><td>Más de 0,4 y menos de 0,55 g/l</td><td>hasta <span class="key">6 meses</span></td></tr>
<tr><td>Más de 0,55 g/l</td><td>hasta <span class="key">1 año</span></td></tr>
</table></div>
<ul>
  <li>Por alcoholemia positiva se pierden <strong>todos los puntos</strong> de la licencia (Caminera).</li>
  <li>Las multas se calculan en <strong>Unidades Fijas (U.F.)</strong>: cada una vale lo que un litro de nafta. Faltas leves hasta 100 U.F., graves hasta 200 y muy graves hasta 400. Si se paga dentro de los 10 días, hay 50% de descuento.</li>
  <li><strong>Conductor designado:</strong> los grupos de dos o más personas que van en auto a un local nocturno deben designar un conductor que <strong>no puede tomar alcohol</strong>. Si lo hace, se le puede inhabilitar hasta 6 meses, y el local también puede ser multado e inhabilitado.</li>
</ul>
<div class="callout warn"><b>¿Y en las calles de la ciudad de Córdoba?</b><p>La ordenanza municipal 10.216 fijaba <strong>0,4 g/l</strong> para las calles y avenidas de la Capital, y hubo proyectos para llevarla a cero. Como rige la ley nacional y las rutas y la Circunvalación son de alcohol cero, en el examen respondé siempre <strong>alcohol cero</strong>.</p></div>

<h3>Sistema de puntos en Córdoba</h3>
<ul>
  <li>Cada licencia empieza con <span class="key">20 puntos</span>. Cada infracción descuenta puntos según el Codificador de Infracciones.</li>
  <li>Si te quedás sin puntos, quedás <strong>inhabilitado</strong> para conducir por un tiempo.</li>
  <li>Se pueden recuperar <span class="key">4 puntos</span> haciendo un curso de educación vial (nunca más de los perdidos). Se puede hacer un curso cada <strong>2 años</strong> (cada año, si sos conductor profesional).</li>
  <li>Después de <span class="key">2 años sin infracciones</span> se recuperan los 20 puntos iniciales.</li>
  <li>Por alcoholemia positiva, la quita de puntos es <strong>total</strong>.</li>
</ul>

<h3>Licencias: Decreto Nacional 196/2025</h3>
<p>Desde marzo de 2025 la reglamentación nacional de la Ley 24.449 cambió así:</p>
<ul>
  <li><strong>Licencia digital:</strong> se otorga en formato digital (app Mi Argentina) y puede tener también una copia física. La física no tiene vencimiento propio: vale mientras valga la digital. Las dos valen lo mismo.</li>
  <li>Hasta los <span class="key">21 años</span> solo se pueden obtener las clases <strong>A y B</strong>. Entre los 21 y los 65, todas.</li>
  <li>Para <strong>renovar</strong> se presenta una <strong>constancia de aptitud psicofísica</strong> de profesionales o centros registrados ante la ANSV. Si tenés infracciones graves, también tenés que volver a rendir los exámenes teórico-prácticos.</li>
  <li><strong>Mayores:</strong> clases A, B y G renuevan la aptitud psicofísica cada <strong>3 años</strong>; C, D y E, cada <strong>2 años</strong>; y los mayores de <span class="key">70 años</span>, <strong>todos los años</strong>.</li>
  <li><strong>Principiantes:</strong> los primeros <span class="key">6 meses</span> llevan el cartel identificatorio y no pueden manejar en zonas céntricas, autopistas ni semiautopistas. Si cometen una <strong>falta grave en los primeros 2 años</strong>, se les suspende la licencia y deben rendir de nuevo el examen teórico-práctico.</li>
  <li>El examen teórico (ética ciudadana, conducción, señalamiento y legislación) puede ser presencial o remoto, según la jurisdicción.</li>
</ul>

<h3>Novedades 2026 en Córdoba <span class="tag warn">Nuevo</span></h3>
<p><strong>Reforma de la Ley Provincial 8.560 (vigente desde enero de 2026).</strong> Lo que más se pregunta:</p>
<ul>
  <li><strong>Luces encendidas siempre</strong> en rutas nacionales y provinciales, tramos señalizados y túneles, de día y de noche.</li>
  <li><strong>Motos:</strong> luces bajas o diurnas encendidas <span class="key">todo el día y en todo lugar</span>.</li>
  <li>Las <strong>luces diurnas automáticas</strong> (las que se prenden al arrancar el auto) son válidas en lugar de las bajas.</li>
  <li>Con <strong>lluvia intensa, niebla, humo o polvo</strong>: luces bajas obligatorias, y antiniebla si corresponde.</li>
  <li><strong>Controles digitales:</strong> cámaras y dispositivos electrónicos, presenciales o remotos, pueden constatar infracciones en rutas, peajes y corredores viales.</li>
  <li><strong>Notificaciones:</strong> al domicilio de la licencia o al <strong>domicilio electrónico</strong> (Ciudadano Digital, CiDi).</li>
  <li><strong>Juzgamiento:</strong> la falta se juzga donde se cometió, pero si vivís a más de <span class="key">60 km</span> del juzgado podés hacer el descargo en tu jurisdicción.</li>
  <li><strong>Sanciones:</strong> siguen siendo leves, graves y muy graves. Se suman <strong>trabajo comunitario</strong>, <strong>cursos obligatorios</strong> de seguridad vial y <strong>apercibimientos sin multa</strong>, que cuentan si reincidís.</li>
</ul>
<p><strong>Nueva Guía de Estudio de la Municipalidad de Córdoba (noviembre de 2026).</strong> Reúne la Ley 24.449 y las normas locales en un solo material, que la Municipalidad presenta como de consulta obligatoria para el teórico. Sus cuestionarios de práctica hacen foco en:</p>
<ul>
  <li><strong>Prioridades de paso</strong> en rotondas, avenidas y cruces.</li>
  <li><strong>Alcohol cero</strong> al volante.</li>
  <li><strong>Conducción en montaña</strong> (sierras): freno motor, bocina en curvas cerradas, luces en túneles.</li>
  <li>Circulación cerca del <strong>transporte público y escolar</strong>.</li>
</ul>
<p><strong>Trámite en Córdoba Capital (2026).</strong></p>
<ul>
  <li>Turno online en <strong>MiDocta</strong> (reemplazó a VeDi), con usuario CiDi.</li>
  <li>Antes del turno: <strong>Curso Nacional de Educación Vial</strong> digital de la ANSV (certificado impreso; <em>no reemplaza</em> el teórico municipal) y boleta del <strong>CENAT</strong> pagada con al menos <span class="key">48 horas</span> de anticipación.</li>
  <li>El día del turno, en orden: documentación → apto médico (con declaración jurada) → <strong>teórico presencial</strong> → práctico → pago de la tasa → emisión.</li>
  <li>Para el práctico: auto con cédula, seguro e ITV vigentes.</li>
  <li>La licencia sale en formato <strong>digital</strong> (Mi Argentina / MiDocta).</li>
</ul>
<div class="callout warn"><b>Confirmá antes de ir</b><p>Estos datos vienen de noticias y guías de trámite de 2026, no del texto oficial. Revisá la Guía de Trámites de la Municipalidad (guiadetramites.cordoba.gob.ar) y bajá la Guía de Estudio oficial desde cordoba.gob.ar.</p></div>

<h3>Ley Provincial de Tránsito 8.560 (Córdoba)</h3>
<ul>
  <li><strong>Edades mínimas:</strong> <span class="key">21 años</span> para las clases C, D y E (profesionales); <span class="key">18 años</span> para las demás; <span class="key">16 años</span> para ciclomotores de hasta 50 cc y sin pasajeros.</li>
  <li><strong>Vigencia:</strong> hasta <strong>5 años</strong>. En cada renovación se aprueba el psicofísico.</li>
  <li><strong>Licencias profesionales</strong> (C, D y E): exigen haber tenido la clase B al menos <strong>1 año</strong> antes. No se otorga licencia profesional por primera vez a mayores de <strong>65 años</strong>.</li>
  <li>Las licencias que dan los municipios habilitan a conducir en <strong>todas las calles y caminos del país</strong>.</li>
  <li>La ley rige en toda la provincia, <strong>incluidas las rutas nacionales</strong> que pasan por Córdoba.</li>
  <li>Velocidades: las mismas que la Ley 24.449 (ver <a href="#temario/velocidades">Límites de velocidad</a>). En rutas que atraviesan zonas urbanas, <strong>60 km/h</strong> salvo otra señal.</li>
</ul>

<h3>Requisitos actuales para la primera licencia en Córdoba</h3>
<ul>
  <li>DNI con domicilio en la localidad donde tramitás.</li>
  <li>Certificado del <strong>CENAT</strong> (Certificado Nacional de Antecedentes de Tránsito) pagado.</li>
  <li><strong>Libre deuda</strong> de multas municipales y de la Policía Caminera.</li>
  <li>Curso de educación vial, psicofísico, examen teórico y examen práctico.</li>
</ul>
<p class="muted">Los turnos, costos y el formato del teórico dependen de cada municipio. Confirmalos en el Centro Emisor de Licencias de tu localidad.</p>

<div class="remember"><h4>Para recordar</h4><ul>
<li>Alcohol cero: Ley 10.181 (Córdoba, 2014) y Ley 27.714 (Nación, 2023).</li>
<li>Inhabilitación: hasta 0,4 g/l → 3 meses · 0,4-0,55 → 6 meses · más de 0,55 → 1 año.</li>
<li>Puntos: 20 iniciales · el curso devuelve 4 · 2 años sin faltas devuelven los 20.</li>
<li>Córdoba: B desde los 18 · profesionales desde los 21 con 1 año de B.</li>
<li>2026: luces siempre encendidas en rutas · motos con luces todo el tiempo · lluvia/niebla: bajas.</li>
</ul></div>`
},
{
  id: "etica", icon: "🤝", title: "Educación ética y ciudadana",
  src: "Manual del Conductor, cap. I",
  html: `
<p>El manual parte de una idea: <strong>todos somos transeúntes</strong>. A veces peatones, a veces pasajeros, a veces conductores. Las decisiones que tomamos en la vía pública impactan en nuestra vida y en la de los demás: podemos preservar la vida o ponerla en riesgo.</p>
<ul>
  <li>Se busca una <strong>moral autónoma y solidaria</strong>: respetar las normas <em>por convicción</em> y no por mera obediencia a la autoridad.</li>
  <li>Las normas de tránsito son un <strong>producto del consenso social para la convivencia</strong>, no algo arbitrario para aprender de memoria.</li>
  <li>Cada persona puede ser <strong>agente de salud</strong> o <strong>agente de riesgo</strong>.</li>
  <li>La vía pública es un <strong>espacio público de convivencia e interdependencia</strong>.</li>
  <li>Los siniestros <strong>se pueden prevenir y predecir</strong> en gran medida: muchos son errores corrientes de conducción. No son una "fatalidad".</li>
</ul>
<h3>Los tres factores</h3>
<p>Al analizar un siniestro se consideran tres factores: <span class="key">humano</span>, <span class="key">ambiental (la vía)</span> y <span class="key">vehicular</span>.</p>
<h3>Contexto legal</h3>
<p>En 2007 se firmó el <strong>Convenio Federal sobre Acciones en Materia de Tránsito y Seguridad Vial</strong>, y en 2008 la <strong>Ley 26.363</strong> creó la <strong>Agencia Nacional de Seguridad Vial (ANSV)</strong>, a la que adhieren las provincias para coordinar políticas con la Nación.</p>
<h3>Responsabilidades</h3>
<p>Al <strong>Estado</strong> le corresponden el mejoramiento de rutas y caminos, la señalización, los controles y las sanciones. A los <strong>ciudadanos</strong>, conducir con responsabilidad y respeto.</p>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Ley 26.363 (2008) → creó la ANSV.</li>
<li>Respetar normas por convicción, no por obediencia.</li>
</ul></div>`
},
{
  id: "conduccion", icon: "🚗", title: "La conducción",
  src: "Manual del Conductor, cap. II",
  html: `
<h3>Modalidades de conducción</h3>
<ul>
  <li><strong>Sujeto – vehículo:</strong> sabe conducir quien domina los procedimientos y técnicas para manejar el vehículo.</li>
  <li><strong>Sujeto – comunidad:</strong> además de dominar el vehículo, el conductor tiene <strong>conciencia de cuidado</strong>: sabe que su conducta aumenta o disminuye el riesgo de la comunidad. Es la modalidad que propone el manual.</li>
</ul>
<h3>Circulación y velocidad</h3>
<ul>
  <li>Mantener una velocidad <strong>lo más uniforme posible</strong>, evitando frenadas y aceleraciones innecesarias.</li>
  <li>Respetar una adecuada <strong>distancia de seguridad</strong>, conducir con anticipación y previsión.</li>
  <li>Mantener estable el acelerador: las pequeñas variaciones continuas desgastan el auto y aumentan el consumo.</li>
</ul>
<h3>Carril derecho y caravana</h3>
<ul>
  <li>Se recomienda evitar los carriles rápidos y <strong>circular por el carril derecho</strong> a la velocidad correspondiente.</li>
  <li>En caravana, evitar acelerar y frenar constantemente. La <strong>deceleración</strong> (soltar el acelerador y aprovechar la inercia) es una forma segura de frenar con consumo nulo de combustible.</li>
</ul>
<h3>Campo visual y punto ciego</h3>
<ul>
  <li>Mirar hacia adelante a suficiente distancia: <span class="key">unos 200 metros</span>.</li>
  <li>Controlar constantemente los espejos retrovisores (interior y exteriores).</li>
  <li><strong>Puntos ciegos:</strong> zonas que no cubren los tres espejos (central, lateral derecho e izquierdo) ni la visión directa. Hay que verificarlos <strong>girando la cabeza</strong> o inclinando el torso, sobre todo al entrar a una autopista o semiautopista.</li>
  <li>El espejo exterior se ajusta de modo que se vea el extremo de la manija de la puerta delantera en la esquina inferior del espejo.</li>
</ul>
<h3>Maniobras y giros</h3>
<p>Toda maniobra (cambio de velocidad, sobrepaso, estacionamiento, cambio de dirección o de sentido) <strong>implica un riesgo</strong>. Al girar, <strong>la preferencia de paso la tienen los demás</strong>: peatones que cruzan, vehículos transversales y los que vienen de frente.</p>
<ul>
  <li>Hay que ubicarse <span class="key">30 metros antes</span> en el costado más próximo al giro y señalizar con anticipación.</li>
  <li>Verificar por los espejos que los de atrás entendieron la señal.</li>
  <li>Al entrar a una vía de poca importancia, reforzar con la <strong>señal manual</strong>.</li>
  <li>Nunca frenar bruscamente sin avisar: atrás pueden venir motos y bicicletas, difíciles de ver.</li>
</ul>
<h3>Percepción y reacción</h3>
<p>Todos necesitamos un tiempo para reconocer una situación y actuar.</p>
<div class="table-wrap"><table>
<tr><th>Situación</th><th>Tiempo de reacción</th></tr>
<tr><td>Zona urbana</td><td><span class="key">½ a ¾ de segundo</span></td></tr>
<tr><td>Zona rural</td><td>hasta <span class="key">2 ½ segundos</span></td></tr>
<tr><td>Con poca atención o distracción</td><td>se <strong>duplica</strong></td></tr>
<tr><td>Con somnolencia</td><td>supera los <strong>2 segundos</strong></td></tr>
</table></div>
<h3>La velocidad potencia el riesgo</h3>
<p>La velocidad es la <strong>principal causa de pérdida del dominio del vehículo</strong> y del agravamiento de los siniestros. Hay que adaptarla a la carga, la visibilidad, la calzada, el clima, la densidad del tránsito y, principalmente, a tu <strong>estado psicofísico</strong>.</p>
<p><strong>Distancia de frenado:</strong> lo que recorre el vehículo desde que el conductor advierte el peligro hasta que se detiene totalmente. A <span class="key">100 km/h se necesitan 132,30 m</span>.</p>
<div class="callout tip"><b>Regla de los 2 segundos</b><p>Elegí un punto fijo; cuando el auto de adelante pasa por él, contá "mil uno, mil dos". Si llegás antes de terminar, estás demasiado cerca. Con lluvia o de noche, usá 4 segundos (Conducción Consciente).</p></div>
<h3>Condiciones especiales</h3>
<ul>
  <li><strong>De noche:</strong> se pierde información visual (y la noción de la velocidad, por eso se tiende a ir más rápido). Revisar las luces antes de viajar, no encandilar, ir por debajo de la máxima, <strong>no mirar los faros de frente</strong> sino a la derecha guiándose por la línea de borde, y circular siempre con <strong>luces bajas</strong>.</li>
  <li><strong>Montaña y pendientes:</strong> en descensos largos no usar todo el tiempo el freno (se recalienta y pierde eficacia). Bajar con el <strong>mismo cambio que se usaría para subir</strong>, para que el motor regule la velocidad. Se puede usar más la bocina por la poca visibilidad. Encender las luces antes de un túnel.</li>
  <li><strong>Ripio:</strong> se pierde casi toda la adherencia. Se pueden desinflar un poco los neumáticos.</li>
  <li><strong>Barro:</strong> evitarlo; solo aconsejable con doble tracción.</li>
</ul>
<h3>Qué hacer en caso de siniestro</h3>
<ul>
  <li>Detenerse en un lugar seguro, sin aumentar el riesgo ni obstaculizar al personal de socorro. Señalizar con <strong>balizas</strong>.</li>
  <li><strong>Nunca darse a la fuga</strong>: empeora tu situación procesal y tu responsabilidad.</li>
  <li>Llamar lo antes posible al <span class="key">911</span>.</li>
  <li><strong>No mover a los heridos</strong>, salvo riesgo inminente de incendio u otro peligro para su vida.</li>
</ul>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Mirar a 200 m · girar señalizando desde 30 m antes.</li>
<li>Reacción: ½–¾ s urbano, hasta 2½ s rural · a 100 km/h frenás en 132,3 m.</li>
<li>Siniestro: balizas, 911, no mover heridos, no huir.</li>
</ul></div>`
},
{
  id: "velocidades", icon: "⏱️", title: "Límites de velocidad",
  src: "Ley Nacional 24.449 art. 51-52 · Guía del Buen Conductor (Ciudad de Córdoba)",
  html: `
<p>El manual de la Caminera no trae la tabla de velocidades, pero es tema seguro del examen. Estos son los límites de la <strong>Ley Nacional de Tránsito 24.449</strong> (Córdoba adhiere con la Ley 8.560) y de la <strong>Guía del Buen Conductor</strong> para la ciudad de Córdoba.</p>
<h3>Zona urbana (Ciudad de Córdoba)</h3>
<div class="table-wrap"><table>
<tr><th>Lugar</th><th>Máxima</th></tr>
<tr><td>Calles</td><td><span class="key">40 km/h</span></td></tr>
<tr><td>Avenidas</td><td><span class="key">60 km/h</span></td></tr>
<tr><td>Cruce (bocacalle) sin semáforo</td><td><span class="key">30 km/h</span></td></tr>
<tr><td>Cerca de escuelas, clubes o lugares de gran afluencia de público</td><td><span class="key">30 km/h</span> (GBC) · 20 km/h en horario de clases según Ley 24.449</td></tr>
<tr><td>Vías con semáforos coordinados</td><td>la velocidad de la <strong>onda verde</strong></td></tr>
</table></div>
<h3>Rutas y autopistas (Ley 24.449)</h3>
<div class="table-wrap"><table>
<tr><th>Vehículo</th><th>Ruta</th><th>Semiautopista</th><th>Autopista</th></tr>
<tr><td>Motos y automóviles</td><td><span class="key">110</span></td><td><span class="key">120</span></td><td><span class="key">130</span></td></tr>
<tr><td>Camionetas</td><td>110</td><td>110</td><td>110</td></tr>
<tr><td>Microbús, ómnibus y casas rodantes motorizadas</td><td>90</td><td>90</td><td>100</td></tr>
<tr><td>Camiones y autos con casa rodante acoplada</td><td>80</td><td>80</td><td>80</td></tr>
<tr><td>Transporte de sustancias peligrosas</td><td>80</td><td>80</td><td>80</td></tr>
</table></div>
<h3>Límites especiales</h3>
<ul>
  <li><strong>Paso a nivel sin barrera ni semáforo:</strong> 20 km/h, y solo después de asegurarse de que no viene un tren.</li>
  <li><strong>Velocidad mínima:</strong> la <span class="key">mitad de la máxima</span> de la vía (el material de ICC menciona 50 km/h como mínima en rutas convencionales).</li>
  <li>Con niebla, lluvia o humo: velocidad <strong>precautoria</strong>, siempre adaptada a la visibilidad.</li>
</ul>
<div class="callout"><b>Ojo con la palabra "máxima"</b><p>El límite es un <em>máximo</em>, no una velocidad recomendada. Siempre hay que adaptar la velocidad a las condiciones (de noche, por ejemplo, el manual recomienda ir por debajo de la máxima).</p></div>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Ciudad: calles 40 · avenidas 60 · bocacalle sin semáforo 30.</li>
<li>Autos: ruta 110 · semiautopista 120 · autopista 130.</li>
<li>Mínima = la mitad de la máxima.</li>
</ul></div>`
},
{
  id: "prioridades", icon: "🔀", title: "Prioridades, adelantamiento y maniobras",
  src: "Guía del Buen Conductor · Conducción Consciente · Ley 24.449",
  html: `
<h3>Prioridad de paso</h3>
<ul>
  <li>En una esquina sin señalizar, tiene prioridad <strong>el que viene por la derecha</strong>. Vale también para bicicletas.</li>
  <li><strong>Peatones:</strong> tienen prioridad absoluta en la senda peatonal de un cruce sin semáforo. Al girar, siempre hay que ceder el paso a los peatones que cruzan, aunque tengas verde. Si hay un siniestro en la senda de un cruce no semaforizado, <strong>se presume responsable al conductor</strong>.</li>
  <li><strong>Vehículos de emergencia</strong> (ambulancia, bomberos, policía): prioridad absoluta <strong>solo cuando circulan en servicio de urgencia con balizas y sirena encendidas</strong>. Está prohibido encolumnarse detrás de ellos.</li>
  <li><strong>Rotonda:</strong> según el material de Conducción Consciente: 1º el que <strong>sale</strong>, 2º el que <strong>circula dentro</strong>, 3º el que <strong>ingresa</strong>. Es decir, el que está dentro tiene prioridad sobre el que quiere entrar.</li>
  <li><strong>Cuestas estrechas:</strong> tiene prioridad el que <strong>asciende</strong>.</li>
</ul>
<h3>Cuándo se pierde la prioridad de la derecha</h3>
<ul>
  <li>Ante una señal de <strong>PARE</strong> o <strong>CEDA EL PASO</strong>.</li>
  <li>Al desembocar desde una calle de <strong>tierra a una pavimentada</strong>.</li>
  <li>Al salir de un estacionamiento, garaje o playa: siempre se cede el paso a quienes circulan por la calzada.</li>
  <li>Al girar (ceden a peatones y a los que siguen derecho).</li>
</ul>
<h3>Jerarquía de las señales</h3>
<p>Si dos señales se contradicen, se obedece en este orden:</p>
<ol>
  <li><strong>Indicaciones de los agentes de tránsito</strong> y señales transitorias (obras).</li>
  <li><strong>Señales luminosas</strong> (semáforos).</li>
  <li><strong>Señales verticales</strong> (carteles).</li>
  <li><strong>Demarcación horizontal</strong> (pintura en la calzada).</li>
</ol>
<p>Por ejemplo, si el semáforo está en rojo y el inspector te indica avanzar, <strong>obedecés al inspector</strong>. Si el semáforo está apagado, rige el cartel de PARE que tenga el poste.</p>
<h3>Adelantamiento (sobrepaso)</h3>
<ul>
  <li>Se adelanta <strong>por la izquierda</strong>. Secuencia: mirar el espejo, señalizar con la luz de giro izquierda, adelantar, y volver al carril con la luz de giro derecha cuando se ve al adelantado por el espejo.</li>
  <li><strong>Prohibido</strong> adelantar en: <span class="key">puentes, túneles, curvas, pendientes, vías férreas (pasos a nivel) e intersecciones</span>, y con doble línea continua.</li>
  <li><strong>Por la derecha</strong> solo se puede: si el de adelante señalizó que gira a la izquierda (y el carril derecho está libre), o en calzadas de varios carriles del mismo sentido cuando los del carril izquierdo están momentáneamente detenidos.</li>
  <li><strong>Nunca por la banquina</strong>, aunque haya congestión.</li>
  <li>Quien es adelantado no debe acelerar. En ruta, para indicar a quien viene detrás que <em>no</em> adelante (porque viene alguien de frente), se usa la <strong>luz de giro izquierda</strong>; para indicar que puede adelantar, la <strong>derecha</strong>.</li>
</ul>
<h3>Estacionamiento (Ciudad de Córdoba)</h3>
<ul>
  <li>Del <strong>lado derecho</strong>, paralelo al cordón, a <span class="key">no más de 20 cm</span> del cordón.</li>
  <li>Dejando <span class="key">50 cm</span> de separación entre vehículos.</li>
  <li>A <span class="key">no menos de 5 m</span> de la senda peatonal (o de la línea de edificación de la esquina).</li>
  <li>Prohibido a menos de <span class="key">10 m</span> a cada lado de una parada de transporte público, frente a garajes, frente a accesos a playas de estacionamiento y en <strong>doble fila</strong>.</li>
  <li>A la izquierda en calles de mano única, <strong>solo si una señal lo permite</strong>.</li>
  <li>En pendiente: ruedas giradas hacia el cordón y freno de mano.</li>
</ul>
<h3>Otras reglas que toman siempre</h3>
<ul>
  <li><strong>Giro en U:</strong> prohibido en zona urbana.</li>
  <li><strong>Girar a la izquierda</strong> en avenidas con semáforo: solo con flecha verde de giro.</li>
  <li><strong>Celular:</strong> prohibido usarlo con la mano mientras conducís. Para llamar, detenete.</li>
  <li><strong>Bocina:</strong> solo en caso de peligro.</li>
  <li><strong>Luces altas:</strong> de forma excepcional (rutas sin iluminación), cambiando a bajas cuando viene alguien de frente o te acercás a otro vehículo.</li>
  <li><strong>Balizas:</strong> solo para detenciones de emergencia, no en circulación normal.</li>
  <li><strong>Luces de giro:</strong> siempre, de día y de noche, para girar y cambiar de carril.</li>
  <li><strong>Marcha atrás:</strong> solo para estacionar, salir de un garaje o de una calle sin salida.</li>
  <li><strong>Remolque:</strong> con barra rígida (lanza), no con cadena ni soga.</li>
  <li>Prohibido subir o bajar de un vehículo en movimiento, zigzaguear entre carriles, reparar autos en la calzada (salvo para liberar la vía) y lavar autos en la vía pública.</li>
  <li>Un semáforo en verde no autoriza a entrar al cruce si del otro lado hay embotellamiento.</li>
</ul>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Sin señales: la derecha manda. PARE y CEDA quitan la prioridad.</li>
<li>Agente &gt; semáforo &gt; cartel &gt; pintura.</li>
<li>Estacionar: 20 cm del cordón · 50 cm entre autos · 5 m de la senda · 10 m de paradas.</li>
</ul></div>`
},
{
  id: "vehiculo", icon: "🔧", title: "Conozca su vehículo",
  src: "Manual del Conductor, cap. III",
  html: `
<h3>El triángulo accidentológico</h3>
<p>Las causas de los siniestros se estudian en tres grupos. En el siglo XX, el automóvil mató más gente que todas las guerras o pestes del mismo período.</p>
<div class="table-wrap"><table>
<tr><th>Factor</th><th>Participación en siniestros fatales</th></tr>
<tr><td>Humano</td><td><span class="key">70 a 75%</span></td></tr>
<tr><td>Vehículo (fallas)</td><td><span class="key">22 a 25%</span></td></tr>
<tr><td>Vía</td><td><span class="key">menos del 5%</span></td></tr>
</table></div>
<p>Cada lado del triángulo "ayuda" al otro: un buen vehículo puede compensar un error humano o un problema de la ruta. Un vehículo mal mantenido puede causar o agravar un siniestro.</p>
<h3>Verificación Técnica Vehicular (VTV / ITV)</h3>
<ul>
  <li>Todo vehículo con <span class="key">más de 2 años</span> de antigüedad debe hacer una inspección técnica <strong>periódica y obligatoria</strong>. Sin aprobarla <strong>no puede circular</strong>.</li>
  <li>En la Ciudad de Córdoba (ITV) es <strong>anual</strong> para particulares. Vehículos de emergencia, taxis, remises y escolares: cada 6 meses.</li>
  <li>No se pueden cambiar las características originales ni agregar piezas no autorizadas por el fabricante o la reglamentación.</li>
  <li>Si no se aprueba, se indica qué falló y se da un plazo para volver; ahí se revisa solo ese elemento.</li>
</ul>
<h3>Talleres</h3>
<p>Los sistemas de seguridad solo los repara <strong>personal idóneo habilitado</strong>. El tallerista tiene responsabilidad <strong>administrativa</strong> (habilitación municipal), <strong>técnica</strong> (técnico responsable con título), <strong>penal</strong> (si una mala reparación causa un siniestro: homicidio o lesiones culposas), <strong>civil</strong> (daños) y <strong>contravencional</strong>.</p>
<h3>Repuestos y neumáticos</h3>
<ul>
  <li>Los repuestos de seguridad deben estar <strong>homologados</strong> o autorizados por el fabricante.</li>
  <li>El dibujo del neumático <strong>no es un adorno</strong>: sus canales desagotan el agua entre la rueda y el pavimento mojado.</li>
  <li>Profundidad mínima del dibujo: <span class="key">1,6 mm</span>. Con menos, el neumático derrapa, pierde adherencia y dirección.</li>
  <li>Los neumáticos <strong>recauchutados</strong> son repuestos reparados a los que se les cambia la banda de rodamiento.</li>
</ul>
<h3>Seguridad activa y pasiva</h3>
<div class="table-wrap"><table>
<tr><th>Activa (primaria)</th><th>Pasiva</th></tr>
<tr><td><strong>Evita</strong> que ocurra el siniestro: frenos, luces, neumáticos, dirección… y también revisión médica, educación, autopistas, fiscalización.</td>
<td><strong>Atenúa</strong> las consecuencias una vez ocurrido: cinturón, airbag, cabezal, casco… y el seguro o la atención sanitaria de urgencia.</td></tr>
</table></div>
<ul>
  <li><strong>Cinturón de seguridad:</strong> reduce un <span class="key">80%</span> la mortalidad de los ocupantes. Es obligatorio para <strong>todos los ocupantes</strong>, también en la ciudad: más del <span class="key">50%</span> de las heridas graves y muertes ocurren a <span class="key">menos de 50 km/h</span>.</li>
  <li><strong>Cabezal (apoyacabezas):</strong> evita el <strong>efecto látigo</strong> en la columna ante un impacto desde atrás. Debe quedar a la altura de la cabeza.</li>
  <li><strong>Niños:</strong> los menores de <span class="key">10 años</span> viajan en el asiento trasero con sistema de retención (GBC, Ciudad de Córdoba; el material de ICC dice 12 años).</li>
</ul>
<h3>Motos</h3>
<ul>
  <li><strong>Casco obligatorio</strong> para conductor y acompañante. Evita lesiones en un <span class="key">80%</span> de los accidentes. Es seguridad pasiva.</li>
  <li><strong>Anteojos:</strong> obligatorios solo para el conductor (si el casco no tiene visera).</li>
  <li>Circulan por la derecha, de a uno en fondo. Ciclomotor conducido por menor de 18 años: <strong>sin acompañante</strong>.</li>
</ul>
<h3>Bicicletas y triciclos</h3>
<ul>
  <li><strong>Timbre</strong> audible a no menos de <span class="key">30 m</span>.</li>
  <li><strong>Luz delantera blanca</strong> que permita ver a no menos de <span class="key">10 m</span> y sea visible a no menos de <span class="key">100 m</span>, más un reflectante blanco adelante.</li>
  <li><strong>Luz trasera roja</strong> y reflectante rojo atrás. Pedales, manubrio y asiento con material reflectante.</li>
  <li>Circulan por la derecha junto a la acera. No pueden ir por rutas, autopistas ni semiautopistas en zonas rurales.</li>
</ul>
<h3>Elementos que el auto debe llevar</h3>
<p>Matafuego, <strong>dos balizas portátiles</strong>, rueda de auxilio con gato y llave, botiquín. En la ciudad pueden removerte el auto con grúa si circula sin ambas patentes, sin paragolpes, sin guardabarros, con neumáticos lisos o con emisión excesiva de humo.</p>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Factor humano 70-75% · vehículo 22-25% · vía &lt;5%.</li>
<li>VTV desde los 2 años · dibujo mínimo 1,6 mm.</li>
<li>Cinturón −80% mortalidad · casco evita lesiones en el 80%.</li>
</ul></div>`
},
{
  id: "via", icon: "🛣️", title: "La vía pública",
  src: "Manual del Conductor, cap. IV",
  html: `
<p>La vía pública es el <strong>espacio común y primario</strong> donde se desarrollan las relaciones humanas. La libertad de circulación es un derecho consagrado en la <strong>Constitución Nacional</strong>, con regulaciones para garantizar la libertad, la igualdad y la paz pública. El objetivo principal de las normas de tránsito es la <strong>seguridad vial</strong>: prevenir y evitar siniestros.</p>
<h3>Funciones de la vía pública</h3>
<ul>
  <li><strong>Convivencia-esparcimiento:</strong> donde se privilegia la seguridad, la tranquilidad y el buen ambiente. No debe ser interferida por el tránsito.</li>
  <li><strong>Circulación:</strong> facilita la movilidad. Debe estar aislada de la anterior. Ahí los "lomos de burro" son <strong>peligrosos</strong> (autopistas, rutas, avenidas).</li>
  <li><strong>Accesibilidad:</strong> conecta las dos anteriores (calles para residentes, proveedores, buses escolares). No se permite circulación rápida. Es el <strong>único ámbito</strong> donde se justificarían los lomos de burro.</li>
  <li><strong>Ecológica:</strong> preserva los espacios verdes, "pulmón" de la ciudad.</li>
</ul>
<p>Según su diseño, una vía puede ser: <strong>principal</strong> (tránsito pasante), <strong>colectora</strong> (lo recoge y distribuye), <strong>residencial</strong>, <strong>pesada</strong> (carga) o <strong>preferencial/exclusiva</strong> (peatones, ciclistas o pasajeros).</p>
<h3>Contaminación</h3>
<p>El automotor causa al menos <span class="key">dos tercios</span> de la degradación del aire y del ruido en zonas urbanas densas (gases, partículas de amianto de frenos, polvo de caucho, pérdida de fluidos). Qué hacer: no tirar residuos, mantener el escape en buen estado, usar la bocina solo en emergencias y cambiar aceite y filtros en comercios que los desechen correctamente.</p>
<h3>Obstrucciones</h3>
<p>Las calzadas deben estar libres. Un objeto caído genera una zona de peligro que hay que <strong>balizar o señalizar de inmediato</strong>. Las obstrucciones programadas (competencias, manifestaciones, obras) necesitan <strong>permiso de la autoridad local</strong> y vías alternativas.</p>
<h3>Publicidad</h3>
<p>Prohibido colocar carteles en árboles, postes, puentes, señales viales o cables. La publicidad debe estar habilitada. Si un cartel mal colocado causa un accidente, responden el <strong>comercio anunciado y la empresa que lo colocó</strong>.</p>
<div class="remember"><h4>Para recordar</h4><ul>
<li>4 funciones: convivencia, circulación, accesibilidad, ecológica.</li>
<li>Lomos de burro solo en vías de accesibilidad.</li>
<li>Auto = 2/3 de la contaminación urbana.</li>
</ul></div>`
},
{
  id: "psicofisico", icon: "🧠", title: "Condiciones psicofísicas",
  src: "Manual del Conductor, cap. V",
  html: `
<p>El factor humano es una de las principales causas de siniestros. Antes de manejar hay que evaluar si el estado físico y mental es adecuado. La <strong>vista</strong> es uno de los sentidos más importantes.</p>
<h3>La vista</h3>
<ul>
  <li><strong>Visión periférica:</strong> ver "con el rabillo del ojo" lo que pasa a los costados sin perder la visión frontal. Para ver con más profundidad, usar los espejos.</li>
  <li><strong>Estimar distancias y velocidades:</strong> clave para adelantar en caminos de dos carriles o calcular la velocidad de un tren antes de un paso a nivel.</li>
  <li><strong>De noche:</strong> si te molestan las luces de frente, no manejes más de lo necesario. Si usás anteojos o lentes de contacto, <strong>nunca podés manejar sin ellos</strong> (y tenés que declararlo). De noche, <strong>nada de lentes oscuros ni de contacto de color</strong>.</li>
</ul>
<h3>Conductores con capacidades diferentes</h3>
<p>Pueden manejar correctamente con las <strong>adaptaciones</strong> necesarias en la persona, el vehículo o ambos. Las adaptaciones deben estar <strong>homologadas</strong> y hechas por talleres autorizados. No se deben suprimir los comandos estándar. Para la licencia (clase F) el trámite es igual, pero se rinde el examen <strong>con el auto adaptado</strong>.</p>
<h3>Cansancio</h3>
<p>Provoca falta de visión y disminuye la capacidad de reacción. Conducción Consciente recomienda <strong>parar cada 2 horas</strong> (o unos 200 km) y no manejar en horas habituales de descanso. Ni el café ni los estimulantes quitan la fatiga.</p>
<h3>Alcohol</h3>
<ul>
  <li>Reduce todas las capacidades necesarias para manejar: afecta los reflejos, retarda la reacción, reduce la visión y dificulta estimar distancias y velocidades.</li>
  <li>Llega al cerebro entre <span class="key">20 y 40 minutos</span> después de ingerido.</li>
  <li><strong>Alcoholemia:</strong> cantidad de alcohol en sangre. Se mide en <strong>gramos por litro de sangre</strong> o en <strong>miligramos por litro de aire exhalado</strong>.</li>
  <li>La absorción varía según peso, contextura, sexo y momento: en <strong>ayunas</strong> se absorbe más.</li>
</ul>
<p>Lo que dice el manual de la Caminera (2014):</p>
<div class="table-wrap"><table>
<tr><th>Alcoholemia</th><th>Consecuencia según el manual</th></tr>
<tr><td>Más de 0,5 g/l</td><td>Se considera <strong>intoxicación alcohólica</strong></td></tr>
<tr><td>0,5 a 1 g/l</td><td>Alcoholemia <strong>riesgosa</strong>: secuestro del vehículo y multa</td></tr>
<tr><td>Más de 1 g/l</td><td>Alcoholemia <strong>peligrosa</strong>: falta grave, secuestro del vehículo, retención de la licencia, posible arresto</td></tr>
<tr><td>Conductores profesionales</td><td><strong>0,0 g/l</strong>, sin tolerancia</td></tr>
<tr><td>Motociclistas</td><td>0,2 g/l</td></tr>
</table></div>
<div class="callout warn"><b>Actualizado: hoy rige ALCOHOL CERO</b><p>En Córdoba la <strong>Ley Provincial 10.181</strong> (2014) fija <strong>0 g/l para todos los conductores</strong>, y desde 2023 la <strong>Ley Nacional 27.714</strong> hace lo mismo en todo el país. Las cifras de la tabla de arriba son del manual de 2014: aprendelas por si te preguntan "según el manual", pero si te preguntan cuánto se puede tomar antes de manejar, la respuesta es <strong>nada</strong>. Las sanciones actuales están en <a href="#temario/vigente">Normativa vigente</a>.</p></div>
<h3>Celular</h3>
<p>Quita la atención del manejo y una llamada inesperada puede alterar al conductor (ansiedad, tensión). Para llamar o atender hay que <strong>detenerse al costado de la vía</strong>.</p>
<h3>Medicamentos y drogas</h3>
<ul>
  <li>Muchos medicamentos (antidepresivos, ansiolíticos, antialérgicos, antivirales…) causan <strong>somnolencia</strong> y trastornos visuales. Consultá al médico y leé el prospecto. Está prohibido manejar bajo medicamentos que alteren tus facultades.</li>
  <li>Drogas comunes que alteran gravemente la conducción: cannabis, cocaína, éxtasis, alucinógenos y anfetaminas.</li>
</ul>
<div class="remember"><h4>Para recordar</h4><ul>
<li>El alcohol llega al cerebro en 20-40 minutos.</li>
<li>Manual: &gt;0,5 g/l intoxicación · 0,5-1 riesgosa · &gt;1 peligrosa · profesionales 0,0 · motos 0,2.</li>
<li>Hoy: alcohol cero para todos (Ley 27.714).</li>
</ul></div>`
},
{
  id: "senales-teoria", icon: "🚦", title: "Señales viales (teoría)",
  src: "Manual del Conductor, cap. VI · Conducción Consciente",
  html: `
<p>Las señales transmiten <strong>órdenes, advertencias e información</strong>. Se expresan con placas retrorreflectivas, luces, marcas en el pavimento y otros dispositivos cuyas formas y colores tienen un significado genérico. En la sección <a href="#senales" data-nav="senales">Señales</a> las vas a ver dibujadas.</p>
<h3>Señales verticales</h3>
<div class="table-wrap"><table>
<tr><th>Tipo</th><th>Forma y color</th><th>Función</th></tr>
<tr><td><strong>Reglamentarias</strong></td><td>Redondas, blancas, con borde rojo. Excepciones: <strong>PARE</strong> (octógono rojo) y <strong>CEDA EL PASO</strong> (triángulo invertido).</td><td>Prohíben, restringen u obligan. Su incumplimiento es falta.</td></tr>
<tr><td><strong>Preventivas</strong></td><td>Cuadradas con una diagonal vertical (rombo), <strong>amarillas</strong>. Las de <strong>peligro</strong> son triangulares blancas con borde rojo.</td><td>Advierten un peligro y su naturaleza.</td></tr>
<tr><td><strong>Informativas</strong></td><td>Cuadradas o rectangulares, <strong>azules o verdes</strong> (también blancas).</td><td>Informan destinos, distancias, servicios.</td></tr>
<tr><td><strong>Transitorias</strong></td><td>Similares a las preventivas (fondo <strong>naranja</strong>), más conos, vallas, tambores, cintas, balizas y banderilleros.</td><td>Obras o situaciones temporales.</td></tr>
</table></div>
<div class="callout"><b>Pregunta trampa típica</b><p>"Las señales preventivas prohíben y restringen": <strong>falso</strong>, eso lo hacen las reglamentarias. "Las informativas advierten riesgos": <strong>falso</strong>, eso lo hacen las preventivas.</p></div>
<h3>Demarcación horizontal</h3>
<p>Marcas pintadas sobre el pavimento para regular, advertir, informar y encauzar la circulación. Colores: <strong>blanco, amarillo y rojo</strong>. <strong>No se debe circular sobre ellas.</strong></p>
<ul>
  <li><strong>Longitudinales:</strong> ubican al conductor en la calzada. Pueden ser divisorias de carril, de mano (central) o de borde de calzada.</li>
  <li><strong>Línea continua:</strong> no se puede cruzar (ni cambiar de carril ni adelantar). <strong>Doble línea continua</strong> en curvas y pendientes: prohibido adelantar.</li>
  <li><strong>Línea discontinua:</strong> permite cambiar de carril o adelantar con precaución.</li>
  <li><strong>Línea de detención (banda de PARE):</strong> obliga a detenerse antes de ella.</li>
  <li><strong>Senda peatonal</strong> (cebra): prioridad del peatón.</li>
  <li><strong>Triángulo pintado</strong> en la calzada: ceda el paso. <strong>Flechas</strong>: indican el sentido obligatorio del carril.</li>
</ul>
<h3>Señales luminosas (semáforos)</h3>
<ul>
  <li><strong>Verde:</strong> avanzar o doblar, salvo a la izquierda en vías de doble mano sin luz de giro.</li>
  <li><strong>Amarillo:</strong> detenerse si se estima que no se alcanza a cruzar.</li>
  <li><strong>Rojo:</strong> detenerse antes de la línea de PARE o de la senda peatonal.</li>
  <li><strong>Rojo intermitente:</strong> equivale a <strong>PARE</strong>: detenerse y seguir cuando no haya riesgo.</li>
  <li><strong>Amarillo intermitente:</strong> disminuir la velocidad y cruzar con máxima precaución. No da ni quita prioridad.</li>
</ul>
<p>Ojo: los semáforos <strong>no son elementos de protección para el peatón</strong>, sino dispositivos para agilizar el tránsito.</p>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Reglamentarias: círculo blanco con borde rojo · Preventivas: rombo amarillo · Informativas: azul o verde · Transitorias: naranja.</li>
<li>Rojo intermitente = PARE · amarillo intermitente = precaución.</li>
</ul></div>`
},
{
  id: "licencia", icon: "📄", title: "Licencia Nacional de Conducir",
  src: "Manual del Conductor, cap. VII",
  html: `
<p>La Licencia Nacional de Conducir se emite únicamente en los <strong>Centros Emisores de Licencias (CEL)</strong> certificados por la <strong>Agencia Nacional de Seguridad Vial</strong>.</p>
<h3>Qué datos tiene</h3>
<ol type="a">
  <li>Número coincidente con el documento de identidad.</li>
  <li>Apellido, nombre, fecha de nacimiento, domicilio, foto y firma.</li>
  <li>Clase de licencia y vehículos que habilita.</li>
  <li>Prótesis que debe usar o condiciones impuestas (por ejemplo, anteojos). A pedido, alergias a medicamentos.</li>
  <li>Fechas de otorgamiento y vencimiento, funcionario y organismo.</li>
  <li><strong>Grupo y factor sanguíneo</strong>.</li>
  <li>A pedido del titular, su voluntad de ser <strong>donante de órganos</strong>.</li>
</ol>
<h3>Clases de licencia</h3>
<div class="table-wrap"><table>
<tr><th>Clase</th><th>Habilita</th></tr>
<tr><td><strong>A.1</strong></td><td>Ciclomotores, para menores de entre 16 y 18 años.</td></tr>
<tr><td><strong>A.2</strong></td><td>Motos de menor potencia: entre 50 y 150 cc.</td></tr>
<tr><td><strong>A.2.1</strong></td><td>Motos (incluidos ciclomotores, triciclos y cuatriciclos) hasta 150 cc. Requiere 2 años de habilitación previa para ciclomotor.</td></tr>
<tr><td><strong>A.2.2</strong></td><td>Motos de más de 150 cc y hasta 300 cc. Requiere 2 años con una moto de menor potencia (que no sea ciclomotor).</td></tr>
<tr><td><strong>A.3</strong></td><td>Motos de más de 300 cc.</td></tr>
<tr><td><strong>A.4</strong></td><td>Motos de cualquier cilindrada usadas para actividad comercial e industrial.</td></tr>
<tr><td><strong>B.1</strong></td><td><strong>Autos, utilitarios, camionetas y casas rodantes motorizadas hasta 3.500 kg</strong>. Es la licencia del auto particular.</td></tr>
<tr><td><strong>B.2</strong></td><td>Lo de B.1 con un acoplado de hasta 750 kg o casa rodante no motorizada.</td></tr>
<tr><td><strong>C</strong></td><td>Camiones sin acoplado ni semiacoplado y casas rodantes motorizadas de más de 3.500 kg, más lo de B.1.</td></tr>
<tr><td><strong>D.1</strong></td><td>Transporte de pasajeros hasta 8 plazas, más B.1.</td></tr>
<tr><td><strong>D.2</strong></td><td>Transporte de más de 8 pasajeros, más B, C y D.1.</td></tr>
<tr><td><strong>D.3</strong></td><td>Servicios de urgencia, emergencia y similares.</td></tr>
<tr><td><strong>E.1</strong></td><td>Camiones articulados y/o con acoplado, más B y C.</td></tr>
<tr><td><strong>E.2</strong></td><td>Maquinaria especial no agrícola.</td></tr>
<tr><td><strong>E.3</strong></td><td>Transporte de cargas peligrosas.</td></tr>
<tr><td><strong>F</strong></td><td>Vehículos adaptados para personas con discapacidad (se rinde con el vehículo adaptado).</td></tr>
<tr><td><strong>G.1 / G.2</strong></td><td>Tractores agrícolas / maquinaria especial agrícola.</td></tr>
</table></div>
<p class="muted">La licencia B <strong>no</strong> habilita motos; la A habilita solo motos; una licencia particular no habilita a conducir transporte público.</p>
<h3>Renovación</h3>
<ul>
  <li><strong>Vigencia general: 5 años.</strong> La licencia vencida <strong>inhabilita para conducir</strong>.</li>
  <li>Según el manual: entre <span class="key">61 y 70 años</span> (inclusive), por <strong>3 años</strong>; desde los <span class="key">71 años</span>, siempre por <strong>1 año</strong>. <span class="tag warn">Actualizado</span> Desde el Decreto 196/2025, los mayores de 70 renuevan la aptitud psicofísica cada año y las clases A, B y G cada 3 años.</li>
  <li><strong>Cambio de domicilio:</strong> se denuncia en el Registro Civil y se acredita en el CEL dentro de <span class="key">90 días</span>; se emite una nueva licencia por el período que le resta, contra entrega de la anterior.</li>
  <li><strong>Extravío o robo:</strong> denuncia policial y luego trámite del duplicado en el CEL. El duplicado vence el mismo día que vencía la original.</li>
</ul>
<h3>Menores de edad y principiantes</h3>
<ul>
  <li>Con <span class="key">17 años</span> se puede pedir la licencia clase A y B con <strong>autorización de ambos padres</strong>. Cualquiera de ellos puede revocarla en cualquier momento (y se retiene la licencia).</li>
  <li>Se otorga por <strong>1 año</strong> la primera vez y por <strong>3 años</strong> en la siguiente renovación.</li>
  <li>Llevan dos letreros <strong>"PRINCIPIANTE"</strong> (fondo verde, letras blancas) en la parte inferior del parabrisas y en la luneta.</li>
  <li>Durante los primeros <span class="key">6 meses</span> no pueden manejar en <strong>zonas céntricas, autopistas ni semiautopistas</strong>.</li>
</ul>
<div class="callout warn"><b>Actualizado para Córdoba</b><p>La Ley Provincial 8.560 fija <strong>18 años</strong> como edad mínima para la clase B (y 16 para ciclomotores de hasta 50 cc sin pasajeros), así que en Córdoba no se aplica la licencia a los 17 que menciona el manual. Además, la mayoría de edad en Argentina es a los 18 desde 2009 (el manual dice 21). Los principiantes: 6 meses con cartel, sin centro ni autopistas, y suspensión si cometen una falta grave en los primeros 2 años (Decreto 196/2025).</p></div>
<h3>Manejar en el exterior y extranjeros en Argentina</h3>
<ul>
  <li><strong>Mercosur</strong> (Argentina, Brasil, Paraguay y Uruguay): Resolución 35/2002. Se circula con DNI válido, licencia, documento de turista, autorización para conducir (si corresponde), título del auto y seguro vigente. Con autos de alquiler: Autorización para Circulación en el Mercosur (ACM).</li>
  <li><strong>Chile:</strong> acuerdo bilateral de 1971 (Antofagasta). Alcanza con la licencia nacional.</li>
  <li><strong>Italia y España:</strong> acuerdos de reconocimiento recíproco y <strong>canje</strong> de licencias.</li>
  <li><strong>Resto del mundo:</strong> <strong>Convención de Ginebra de 1949</strong> (Ley 14.814). Se exige tener al menos 18 años; si la licencia no sigue el modelo del anexo 9, hace falta la <strong>Licencia Internacional</strong> que emite el <strong>Automóvil Club Argentino</strong>.</li>
</ul>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Auto particular = B.1 (hasta 3.500 kg).</li>
<li>Vigencia 5 años · 61-70 años: 3 años · 71+: 1 año.</li>
<li>Cambio de domicilio: 90 días · principiante: 6 meses sin centro ni autopistas.</li>
</ul></div>`
},
{
  id: "ciudad", icon: "🏙️", title: "Normas de la Ciudad de Córdoba",
  src: "Guía del Buen Conductor (Municipalidad de Córdoba)",
  html: `
<p>La Guía del Buen Conductor reúne 205 preguntas basadas en el Código de Tránsito municipal (Ordenanza 9.981 y Decreto 511/99) y ordenanzas de alcoholemia, cinturón, transporte escolar y autos de alquiler. Lo más importante:</p>
<h3>Licencia y documentación</h3>
<ul>
  <li>Hay que portar la licencia vigente; debe estar firmada por el titular.</li>
  <li>Los cambios de datos (como necesitar anteojos o cambiar de domicilio) se denuncian dentro de <span class="key">90 días</span>.</li>
  <li>Una licencia de otro municipio <strong>no es válida</strong> para quien vive en Córdoba.</li>
  <li>Circular sin licencia o sin ambas patentes es causa de <strong>remoción del vehículo</strong> (grúa).</li>
  <li>Patentes: fijas, en su lugar, limpias y legibles. Ante extravío, solo con autorización del Registro del Automotor.</li>
  <li>Conducir alcoholizado causa la <strong>retención de la licencia</strong>.</li>
</ul>
<h3>Alcoholemia según la Guía</h3>
<div class="table-wrap"><table>
<tr><th>Conductor</th><th>Límite</th></tr>
<tr><td>Particular mayor de 21 años</td><td>0,4 g/l (en aire espirado) — <span class="tag warn">hoy alcohol cero</span></td></tr>
<tr><td>Camión hasta 3.500 kg sin acoplado (cat. C)</td><td>0,2 g/l — <span class="tag warn">hoy alcohol cero</span></td></tr>
<tr><td>Motos, camiones con acoplado, colectivos, taxis, remises, escolares, emergencias y seguridad</td><td><strong>0,0 g/l</strong></td></tr>
</table></div>
<h3>Vehículos de emergencia y servicios</h3>
<ul>
  <li>Emergencias en servicio con balizas y sirena pueden no respetar las normas si es imprescindible para su misión.</li>
  <li>Vehículos de seguridad: balizas <strong>azules</strong> intermitentes.</li>
  <li>Transporte público: ascenso y descenso en paradas señalizadas o, si no hay, <span class="key">30 m antes</span> de la esquina; prohibido fumar.</li>
  <li>Transporte escolar: puertas cerradas hasta detenerse; ascenso y descenso en la misma cuadra; solo puede llevar escolares durante el servicio.</li>
  <li>Taxis: taxímetro desde el inicio del viaje, el camino más corto si el pasajero no indica otro, comprobante del viaje.</li>
</ul>
<h3>Carga y camiones</h3>
<ul>
  <li>Carga a granel o polvorienta: no puede sobrepasar el borde de la caja y debe ir cubierta.</li>
  <li>Casas rodantes y camiones solo pueden pernoctar en espacios señalizados.</li>
</ul>
<h3>Peatones</h3>
<ul>
  <li>Cruzan por la senda o, si no hay, por la prolongación imaginaria de la vereda.</li>
  <li>Si hay pasos a distinto nivel (puentes), están obligados a usarlos.</li>
  <li>En caminos sin vereda caminan por fuera de la calzada, <strong>de frente al tránsito</strong> (en contra del sentido de circulación).</li>
</ul>
<div class="remember"><h4>Para recordar</h4><ul>
<li>Cambios de datos en 90 días · licencia de otro municipio no vale.</li>
<li>Taxis, remises, escolares, colectivos, motos: 0,0 g/l.</li>
</ul></div>`
}
];
