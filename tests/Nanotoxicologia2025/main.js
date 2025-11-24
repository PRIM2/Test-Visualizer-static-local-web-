
const TEST_TITLE = "Nanotoxicologia2025";

// 3) Asignar título automáticamente
document.addEventListener("DOMContentLoaded", () => {
  const titleEl = document.getElementById("test-title");
  if (titleEl) titleEl.textContent = TEST_TITLE;
});


// Contenido
const QUESTIONS = [
  {
    id: 1,
    text: "La toxicocinética se ocupa fundamentalmente de:",
    options: [
      "Los mecanismos moleculares de toxicidad en la célula diana",
      "Los procesos de absorción, distribución, metabolización y excreción de los tóxicos",
      "La relación entre dosis y frecuencia de aparición de cáncer en la población",
      "La modificación de la respuesta del organismo mediante fármacos antídoto"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    text: "Cuál de las siguientes parejas recoge correctamente los procesos incluidos en el acrónimo ADME:",
    options: [
      "Absorción, Distribución, Mutación, Eliminación",
      "Acción, Difusión, Metabolismo, Excreción",
      "Absorción, Distribución, Metabolización, Excreción",
      "Acumulación, Difusión, Metabolismo, Eliminación"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    text: "En el caso de los nanomateriales manufacturados, la vía de entrada más relevante en el ámbito ocupacional suele ser:",
    options: [
      "La vía oral",
      "La vía dérmica",
      "La vía inhalatoria",
      "La vía intraarterial"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    text: "Cuál de las siguientes afirmaciones sobre la vía inhalatoria es correcta:",
    options: [
      "Las partículas depositadas en el manto mucociliar se eliminan siempre por vía renal",
      "Los cilios de las células epiteliales pueden desplazar el tóxico hacia la boca, dando lugar a deglución",
      "En el epitelio alveolar casi no hay irrigación, por lo que la absorción es lenta",
      "Los nanomateriales no alcanzan nunca el compartimento alveolar"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    text: "Respecto a la absorción dérmica de sustancias químicas:",
    options: [
      "Las sustancias liposolubles atraviesan peor la barrera cutánea que las hidrosolubles",
      "La piel presenta en general una alta permeabilidad y elevada irrigación en toda su superficie",
      "Las lesiones en la piel aumentan el riesgo de absorción sistémica de tóxicos",
      "Las glándulas sudoríparas representan la principal vía de entrada de xenobióticos"
    ],
    correctAnswer: 2
  },
  {
    id: 6,
    text: "Sobre la vía oral en toxicocinética de nanomateriales:",
    options: [
      "En general, la eficiencia de absorción oral de los nanomateriales es muy elevada (>50%)",
      "Los nanomateriales ingeridos no pueden sufrir nunca efecto de primer paso hepático",
      "La superficie de absorción más importante se localiza en el intestino delgado",
      "El estómago es el principal lugar de absorción de la mayoría de nanomateriales"
    ],
    correctAnswer: 2
  },
  {
    id: 7,
    text: "El llamado efecto de primer paso (first-pass effect) se refiere a:",
    options: [
      "La biotransformación presistémica en el hígado de los compuestos absorbidos por vía digestiva",
      "La rápida distribución inicial de un tóxico desde la sangre al tejido adiposo",
      "La eliminación directa de un tóxico inalterado por la bilis",
      "La primera fase de las reacciones de conjugación (Fase II)"
    ],
    correctAnswer: 0
  },
  {
    id: 8,
    text: "Cuál de los siguientes factores favorece la absorción de tóxicos en el tracto gastrointestinal:",
    options: [
      "Una superficie de absorción pequeña y poco irrigada",
      "La presencia de microvellosidades que aumentan el área de absorción",
      "Un tránsito intestinal extremadamente rápido",
      "La ausencia de microflora intestinal"
    ],
    correctAnswer: 1
  },
  {
    id: 9,
    text: "En relación con la absorción oral de nanomateriales metálicos:",
    options: [
      "Suele ser baja, en muchos casos inferior al 1% de la dosis administrada",
      "Su absorción es prácticamente completa, similar a la de pequeñas moléculas lipófilas",
      "No existe ninguna influencia del tamaño primario de la nanopartícula",
      "Los nanomateriales no pueden interaccionar con la mucosa intestinal"
    ],
    correctAnswer: 0
  },
  {
    id: 10,
    text: "La distribución de un xenobiótico se define como:",
    options: [
      "El paso desde el medio externo hasta la sangre",
      "El conjunto de reacciones de oxidación y conjugación",
      "El paso del compuesto desde la sangre a órganos, tejidos y compartimentos corporales",
      "La fracción del compuesto eliminada sin metabolizar"
    ],
    correctAnswer: 2
  },
  {
    id: 11,
    text: "Qué órganos se consideran principales sitios de acumulación de nanomateriales tras administración sistémica:",
    options: [
      "Hígado y bazo",
      "Cerebelo y tiroides",
      "Páncreas y músculo esquelético",
      "Cristalino y retina"
    ],
    correctAnswer: 0
  },
  {
    id: 12,
    text: "Cuál de las siguientes barreras biológicas pueden atravesar determinados nanomateriales:",
    options: [
      "Barrera hematoencefálica y barrera placentaria",
      "Únicamente la barrera cutánea intacta",
      "Sólo la barrera hematotesticular",
      "Ninguna, las nanopartículas quedan siempre confinadas en el torrente sanguíneo"
    ],
    correctAnswer: 0
  },
  {
    id: 13,
    text: "La formación de una biocorona de proteínas sobre la superficie de un nanomaterial en sangre:",
    options: [
      "No tiene impacto sobre su biodistribución",
      "Puede favorecer la opsonización y la captación por el sistema fagocítico mononuclear",
      "Impide cualquier interacción con células inmunitarias",
      "Siempre prolonga de forma indefinida el tiempo de circulación sanguínea"
    ],
    correctAnswer: 1
  },
  {
    id: 14,
    text: "Tras exposición oral o inhalatoria a nanomateriales, en comparación con la administración intravenosa:",
    options: [
      "La tasa de paso al torrente sanguíneo suele ser mucho menor y más lenta",
      "La concentración pico en sangre se alcanza siempre antes",
      "No hay diferencias en el patrón de distribución inicial",
      "La exposición oral nunca da lugar a distribución sistémica"
    ],
    correctAnswer: 0
  },
  {
    id: 15,
    text: "En relación con la biotransformación de xenobióticos:",
    options: [
      "Las reacciones de Fase I tienden a disminuir la polaridad del compuesto",
      "Las reacciones de Fase II suelen conjugar el tóxico con moléculas endógenas aumentando su solubilidad",
      "La biotransformación siempre genera metabolitos menos tóxicos",
      "Las enzimas de biotransformación no pueden inducirse nunca"
    ],
    correctAnswer: 1
  },
  {
    id: 16,
    text: "Cuál de las siguientes afirmaciones es correcta respecto al metabolismo de nanomateriales:",
    options: [
      "Las nanopartículas metálicas se metabolizan de forma muy intensa en el hígado por CYP450",
      "Algunas nanopartículas pueden disolverse liberando iones que sí entran en las rutas de biotransformación",
      "Los nanotubos de carbono son completamente inertes y no sufren degradación",
      "Los recubrimientos poliméricos nunca influyen en su degradación o liberación de fármaco"
    ],
    correctAnswer: 1
  },
  {
    id: 17,
    text: "Se habla de bioactivación cuando:",
    options: [
      "La biotransformación convierte un tóxico en un metabolito menos reactivo",
      "La biotransformación da lugar a un compuesto más tóxico o más reactivo",
      "El tóxico se elimina directamente sin cambios químicos",
      "El compuesto sólo sufre una reacción de conjugación con glucurónido"
    ],
    correctAnswer: 1
  },
  {
    id: 18,
    text: "Cuál de las siguientes afirmaciones sobre la eliminación de nanomateriales es correcta:",
    options: [
      "Nanopartículas muy pequeñas (<5–8 nm) pueden eliminarse preferentemente por vía renal",
      "Nanopartículas de cualquier tamaño se eliminan de forma rápida por filtración glomerular",
      "Las partículas de más de 100 nm se eliminan exclusivamente por vía pulmonar",
      "El tamaño no tiene ninguna influencia en la vía de excreción de los nanomateriales"
    ],
    correctAnswer: 0
  },
  {
    id: 19,
    text: "La vida media biológica (t1/2) de un tóxico en un compartimento se define como:",
    options: [
      "El tiempo que tarda en duplicarse la concentración del tóxico",
      "El tiempo que tarda en reducirse a la mitad la concentración o cantidad de tóxico en ese compartimento",
      "El tiempo desde la exposición hasta la aparición del primer síntoma clínico",
      "El tiempo total necesario para eliminar completamente el tóxico del organismo"
    ],
    correctAnswer: 1
  },
  {
    id: 20,
    text: "La toxicodinamia estudia principalmente:",
    options: [
      "El movimiento del tóxico a través de membranas biológicas",
      "Los mecanismos de acción del tóxico y la relación entre concentración en la diana y efecto biológico",
      "Las rutas de excreción de los metabolitos",
      "La influencia del tamaño de partícula sobre la biocorona"
    ],
    correctAnswer: 1
  },
  {
    id: 21,
    text: "Una curva dosis–respuesta gradual:",
    options: [
      "Describe la frecuencia de respuesta en una población expuesta",
      "Se utiliza sólo para efectos letales",
      "Expresa la intensidad del efecto en función de la dosis en un individuo o sistema",
      "No presenta nunca una dosis umbral"
    ],
    correctAnswer: 2
  },
  {
    id: 22,
    text: "La DL50 (dosis letal 50) se define como:",
    options: [
      "La dosis mínima que produce la muerte en todos los individuos expuestos",
      "La dosis que produce la muerte en el 50% de los individuos expuestos",
      "La dosis que causa efectos reversibles en el 50% de los individuos expuestos",
      "La dosis máxima sin efectos adversos observables"
    ],
    correctAnswer: 1
  },
  {
    id: 23,
    text: "En una comparación entre dos tóxicos, la potencia se relaciona principalmente con:",
    options: [
      "La máxima respuesta que pueden producir (respuesta máxima)",
      "La dosis más baja a la que son capaces de producir un efecto",
      "La vía de excreción predominante",
      "El tiempo que tardan en metabolizarse"
    ],
    correctAnswer: 1
  },
  {
    id: 24,
    text: "El NOAEL (nivel de efectos adversos no observados) se define como:",
    options: [
      "La dosis experimental más baja a la que se observan efectos adversos",
      "La dosis máxima probada en el estudio en la que no se observan efectos tóxicos",
      "La dosis teórica que produce un riesgo de cáncer de 1 caso en 1000",
      "La dosis que produce la muerte en el 10% de la población"
    ],
    correctAnswer: 1
  },
  {
    id: 25,
    text: "La dosis de referencia (RfD) para efectos no carcinogénicos se calcula habitualmente como:",
    options: [
      "RfD = NOAEL × (UF1 × UF2 × MF)",
      "RfD = NOAEL / (UF1 × UF2 × … × MF)",
      "RfD = DL50 / 10",
      "RfD = LOAEL × 100"
    ],
    correctAnswer: 1
  },
  {
    id: 26,
    text: "Según la EFSA, para carcinógenos genotóxicos que interactúan directamente con el ADN:",
    options: [
      "Se asume en general la existencia de un umbral claro de seguridad",
      "Se considera que siempre hay una dosis libre de riesgo",
      "Se asume en general que no existe un umbral, es decir, cualquier dosis conlleva cierto riesgo",
      "Sólo se valoran los efectos a dosis altas, próximos a la DL50"
    ],
    correctAnswer: 2
  },
  {
    id: 27,
    text: "El factor de pendiente del cáncer (Cancer Slope Factor, CSF):",
    options: [
      "Es un índice de toxicidad aguda",
      "Representa la relación cuantitativa entre dosis y riesgo de tumor a bajas dosis",
      "Sólo se utiliza para agentes no carcinogénicos",
      "Equivale numéricamente a la DL50"
    ],
    correctAnswer: 1
  },
  {
    id: 28,
    text: "Cuál de las siguientes afirmaciones describe mejor a un carcinógeno no genotóxico:",
    options: [
      "Interacciona directamente con el ADN produciendo aductos",
      "Necesita siempre activación metabólica para ser carcinogénico",
      "No produce daño directo en el ADN, pero puede promover tumores mediante inflamación crónica u otros mecanismos",
      "Carece de importancia toxicológica porque sus efectos son reversibles"
    ],
    correctAnswer: 2
  },
  {
    id: 29,
    text: "En relación con la genotoxicidad de los nanomateriales:",
    options: [
      "La genotoxicidad primaria directa implica interacción física del nanomaterial con el ADN",
      "La genotoxicidad secundaria se produce sin participación de especies reactivas de oxígeno",
      "Sólo se ha descrito genotoxicidad indirecta por estrés oxidativo",
      "Las nanopartículas no pueden afectar a la maquinaria de reparación del ADN"
    ],
    correctAnswer: 0
  },
  {
    id: 30,
    text: "Cuál de los siguientes procesos se considera un mecanismo central en la toxicidad de muchos nanomateriales:",
    options: [
      "La inhibición completa de la biocorona",
      "La inducción de estrés oxidativo y la generación de especies reactivas de oxígeno",
      "La ausencia de interacción con proteínas celulares",
      "La disminución de la superficie específica del material"
    ],
    correctAnswer: 1
  },
  {
    id: 31,
    text: "Qué efecto se ha descrito con frecuencia en pulmón tras exposición a determinados nanomateriales:",
    options: [
      "Únicamente depresión respiratoria reversible",
      "Inflamación pulmonar, fibrosis y posible carcinogenicidad en algunos casos",
      "Protección frente a otros contaminantes inhalados",
      "Ausencia completa de efectos por la baja biodisponibilidad"
    ],
    correctAnswer: 1
  },
  {
    id: 32,
    text: "En toxicolgía del desarrollo, se denomina embriotoxicidad a:",
    options: [
      "La capacidad de inducir malformaciones estructurales en embriones o fetos",
      "La capacidad de producir efectos tóxicos en la progenie durante las primeras fases, desde la concepción hasta el estado fetal",
      "La toxicidad específica sobre la madre gestante",
      "La capacidad de alterar la fertilidad masculina pero no la femenina"
    ],
    correctAnswer: 1
  }
];


