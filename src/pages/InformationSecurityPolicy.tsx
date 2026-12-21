import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const InformationSecurityPolicy = () => (
  <Layout>
    <PageHeader title="Política de seguridad de la información">
      <p>Versión 1 · <time dateTime="2026-09-08">8 de septiembre de 2026</time></p>
    </PageHeader>
    <section className="pb-20 px-4">
      <div className="container mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
        <h2 className="text-2xl font-bold text-foreground">Objetivos de seguridad de la información</h2>
        <p>
          Los objetivos de seguridad de la información de Balser Technologies S.L.
          responden a su actividad de consultoría, que implica acceder a la infraestructura, el código fuente y los
          datos de sus clientes.
        </p>
        <p>La Alta Dirección (CEO) se compromete a cumplir los siguientes objetivos estratégicos.</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Proteger la confidencialidad, la integridad y la disponibilidad de la información propia y de los clientes a lo largo de cada servicio.</li>
          <li>Cumplir los requisitos de seguridad que los clientes establecen en sus contratos, acuerdos de tratamiento de datos y políticas de acceso.</li>
          <li>Cumplir la normativa aplicable en materia de protección de datos y las obligaciones contraídas con clientes y proveedores.</li>
          <li>Mantener a todo el personal al corriente de sus responsabilidades de seguridad mediante formación anual de concienciación.</li>
          <li>Garantizar que, en un modelo de trabajo íntegramente en remoto, la ubicación de cada persona no reduzca la protección de la información.</li>
          <li>Mejorar continuamente el sistema de gestión de la seguridad de la información (SGSI) a partir de los riesgos, los incidentes, las auditorías y los resultados medidos.</li>
        </ul>
        <p>
          Estos objetivos estratégicos sirven de marco para fijar objetivos medibles en las funciones y niveles
          pertinentes de la organización. Cada objetivo cuenta con un responsable, recursos, un plazo y un indicador.
          La organización los establece y supervisa conforme al procedimiento <em>PRO Objetivos y planificación para
          alcanzarlos</em> y registra su seguimiento en <em>MOD Indicadores del sistema de gestión</em>.
          La Alta Dirección evalúa los avances durante la revisión por la dirección y actualiza los objetivos cuando
          cambian el contexto, los riesgos o los requisitos de los clientes.
        </p>

        <h2 className="text-2xl font-bold text-foreground">Principios fundamentales de seguridad de la información</h2>
        <p>Los siguientes principios guían todas las políticas y procedimientos del SGSI y las decisiones del día a día.</p>

        <h3 className="text-xl font-bold text-foreground">Enfoque basado en el riesgo</h3>
        <p>
          Las medidas de seguridad se ajustan a los riesgos que abordan. La organización identifica, evalúa y trata
          los riesgos y las oportunidades de seguridad de la información en función de su contexto, sus partes
          interesadas y sus objetivos, conforme al <em>PRO Procedimiento de gestión de riesgos</em>.
          La Alta Dirección aprueba el tratamiento de los riesgos y acepta los riesgos residuales.
        </p>

        <h3 className="text-xl font-bold text-foreground">Responsabilidad compartida</h3>
        <p>
          La seguridad de la información es responsabilidad de todos. La Alta Dirección da ejemplo y proporciona
          recursos. Cada persona protege la información y los dispositivos que se le confían. La organización asigna
          responsabilidades de seguridad a cada función, conforme a la <em>POL Política de funciones y responsabilidades
          de seguridad de la información</em>, y espera una conducta ética acorde con el <em>Código de conducta</em>.
        </p>

        <h3 className="text-xl font-bold text-foreground">Mínimo privilegio y necesidad de conocer</h3>
        <p>
          Cada persona solo tiene acceso a la información y los sistemas que necesita para realizar su trabajo.
          En los entornos de los clientes, el personal de ingeniería utiliza las cuentas que facilita cada cliente y
          respeta sus políticas de acceso. La organización registra a los usuarios autorizados y sus permisos en
          el <em>Registro de usuarios autorizados para utilizar la información</em> y los gestiona conforme
          al <em>PRO Procedimiento de gestión del control de acceso lógico</em>.
        </p>

        <h3 className="text-xl font-bold text-foreground">Cumplimiento de los requisitos</h3>
        <p>
          La organización se compromete a cumplir todos los requisitos legales, reglamentarios y contractuales
          aplicables a la seguridad de la información. Presta especial atención a los requisitos de los clientes,
          ya que el personal de ingeniería trabaja en sus entornos y se rige por sus normas.
        </p>

        <h3 className="text-xl font-bold text-foreground">Seguridad desde el diseño</h3>
        <p>
          La organización integra la seguridad y la privacidad desde la primera fase de cada proyecto, herramienta
          interna y actividad de desarrollo de software, conforme al <em>PRO Procedimiento de desarrollo seguro</em>.
        </p>

        <h3 className="text-xl font-bold text-foreground">Mejora continua</h3>
        <p>
          La organización se compromete a mejorar continuamente la idoneidad, la adecuación y la eficacia del SGSI.
          Las auditorías internas, las no conformidades, los incidentes y la revisión por la dirección orientan esa mejora.
        </p>

        <h3 className="text-xl font-bold text-foreground">Uso aceptable de la información y los activos</h3>
        <p>
          La organización promueve el uso responsable de la información y de los dispositivos corporativos.
          Los dispositivos y las cuentas de la empresa se destinan a fines profesionales. El personal trata la
          información según su clasificación. La organización asume los siguientes compromisos.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Asignar formalmente cada dispositivo a una persona mediante el <em>MOD Formulario de asignación de activos</em>. Esa persona responde de su uso adecuado.</li>
          <li>Cifrar los equipos de trabajo, protegerlos frente al software malicioso y mantenerlos actualizados.</li>
          <li>Bloquear el almacenamiento extraíble en los equipos de trabajo para impedir que la información salga de la empresa en soportes sin control.</li>
        </ul>
        <p>
          El personal solo comparte información de clientes mediante herramientas corporativas autorizadas y al
          amparo de acuerdos de confidencialidad. Clasifica y trata la información conforme
          a la <em>POL Política de clasificación y etiquetado de la información</em>.
        </p>
        <p>
          La <em>POL Política de seguridad operativa</em> detalla las normas de uso aceptable, trabajo en remoto
          y utilización de dispositivos móviles.
        </p>

        <h3 className="text-xl font-bold text-foreground">Escritorio despejado y pantalla limpia</h3>
        <p>
          Como todo el trabajo se realiza fuera de las instalaciones de la empresa, otras personas podrían ver una
          pantalla o un documento sin supervisión en cualquier momento. El personal bloquea la pantalla cada vez
          que se ausenta de su puesto. Los dispositivos corporativos se bloquean automáticamente tras un breve
          periodo de inactividad mediante un ajuste que los usuarios no pueden modificar. El personal guarda
          fuera de la vista los documentos impresos con información de la empresa o de sus clientes cuando no los
          utiliza y los destruye de forma segura.
        </p>

        <h3 className="text-xl font-bold text-foreground">Notificación de eventos de seguridad de la información</h3>
        <p>
          La organización fomenta la comunicación temprana de problemas sin temor a que se culpe a quien informa.
          Todo empleado, contratista o tercero comunica sin demora a la Dirección de Tecnología (CTO), por los canales
          de la empresa, cualquier evento de seguridad de la información, debilidad o brecha de datos personales que
          observe o sospeche. El CTO registra los incidentes notificados en el <em>MOD Registro de incidentes de
          seguridad de la información</em> y los gestiona conforme al <em>PRO Procedimiento de gestión de incidentes
          de seguridad de la información</em>. La persona responsable de privacidad evalúa los incidentes que afectan
          a datos personales.
        </p>

        <h2 className="text-2xl font-bold text-foreground">Protección de los activos fuera de las instalaciones</h2>
        <p>
          La organización trabaja íntegramente en remoto y se compromete a proteger los portátiles y demás
          dispositivos dondequiera que se utilicen, tanto en casa como durante los desplazamientos.
          Para ello aplica los siguientes principios.
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong>Custodia.</strong> Fuera de casa, el personal nunca deja un dispositivo de trabajo sin vigilancia,
            en un vehículo ni en una habitación de hotel sin cerrar con llave. Cuando viaja, utiliza la caja fuerte del hotel.
          </li>
          <li>
            <strong>Conexión.</strong> El personal evita realizar trabajos confidenciales en redes wifi públicas,
            da preferencia a un punto de acceso móvil y solo accede a los entornos de los clientes mediante el método
            autorizado por cada cliente.
          </li>
          <li>
            <strong>Protección del dispositivo.</strong> El cifrado completo del disco, la protección de los equipos,
            la instalación de parches y el bloqueo automático de la pantalla protegen la información almacenada
            en cada dispositivo en caso de pérdida o robo.
          </li>
          <li>
            <strong>Pérdida, robo o daño.</strong> El personal comunica inmediatamente al CTO la pérdida, el robo o el daño
            de cualquier dispositivo corporativo. El CTO lo gestiona como un incidente de seguridad de la información.
          </li>
          <li>
            <strong>Devolución.</strong> Al finalizar la relación laboral o contractual, el personal devuelve los dispositivos
            corporativos y deja constancia de la devolución en el <em>MOD Formulario de devolución de activos</em>.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-foreground">Archivo y actualización</h2>
        <p>
          La Alta Dirección aprueba esta política y la persona responsable del SGSI la archiva como información
          documentada bajo control conforme al <em>PRO Procedimiento de gestión de la información documentada</em>.
          La persona responsable del SGSI comunica la política a todo el personal por los canales internos y el portal
          de recursos humanos, y recoge el acuse de recibo de cada persona al incorporarse y después de cada actualización.
          Las partes interesadas pertinentes también pueden consultarla.
        </p>
        <p>
          La persona responsable del SGSI revisa la política a intervalos planificados en el marco de la revisión por
          la dirección prevista en el <em>PRO Proceso de revisión por la dirección</em>, así como cuando se producen
          cambios significativos en la organización, sus servicios, su tecnología o las amenazas a las que se enfrenta.
          El incumplimiento de esta política puede dar lugar a medidas disciplinarias que gestiona la persona responsable
          de recursos humanos.
        </p>

        <h2 className="text-2xl font-bold text-foreground">Documentos de referencia</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>PRO Objetivos y planificación para alcanzarlos</li>
          <li>MOD Indicadores del sistema de gestión</li>
          <li>PRO Procedimiento de gestión de riesgos</li>
          <li>POL Política de funciones y responsabilidades de seguridad de la información</li>
          <li>Código de conducta</li>
          <li>Registro de usuarios autorizados para utilizar la información</li>
          <li>PRO Procedimiento de gestión del control de acceso lógico</li>
          <li>PRO Procedimiento de desarrollo seguro</li>
          <li>MOD Formulario de asignación de activos</li>
          <li>POL Política de clasificación y etiquetado de la información</li>
          <li>POL Política de seguridad operativa</li>
          <li>MOD Registro de incidentes de seguridad de la información</li>
          <li>PRO Procedimiento de gestión de incidentes de seguridad de la información</li>
          <li>MOD Formulario de devolución de activos</li>
          <li>PRO Procedimiento de gestión de la información documentada</li>
          <li>PRO Proceso de revisión por la dirección</li>
        </ul>
      </div>
    </section>
  </Layout>
);

export default InformationSecurityPolicy;
