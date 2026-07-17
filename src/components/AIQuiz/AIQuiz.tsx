import { useState, useEffect, useRef, useCallback } from 'react'
import type { Lang } from '@/types'
import './AIQuiz.css'

/* ── Types ─────────────────────────────────────────────── */
interface Question {
  q: { en: string; de: string }
  options: { en: string; de: string }[]
  correct: number          // 0-based index
  explanation: { en: string; de: string }
}

interface AIQuizProps {
  lang: Lang
}

/* ── Question bank ─────────────────────────────────────── */
const QUESTIONS: Question[] = [
  {
    q: {
      en: 'What does "grounding" mean in the context of LLMs?',
      de: 'Was bedeutet "Grounding" im Kontext von LLMs?',
    },
    options: [
      { en: 'Training the model on physical-world sensor data', de: 'Das Modell auf Sensordaten der realen Welt trainieren' },
      { en: 'Connecting model outputs to verified, real-world information sources', de: 'Modellausgaben mit verifizierten, realen Informationsquellen verbinden' },
      { en: "Reducing the model's temperature to zero", de: 'Die Temperatur des Modells auf null reduzieren' },
      { en: 'Converting model weights to lower precision (quantization)', de: 'Modellgewichte in niedrigere Präzision umwandeln (Quantisierung)' },
    ],
    correct: 1,
    explanation: {
      en: 'Grounding connects LLM outputs to real, verifiable information (e.g., via RAG or tool use) to reduce hallucinations.',
      de: 'Grounding verbindet LLM-Ausgaben mit echten, überprüfbaren Informationen (z.B. über RAG oder Tool-Nutzung), um Halluzinationen zu reduzieren.',
    },
  },
  {
    q: {
      en: 'In a ReAct agent, what does the acronym "ReAct" stand for?',
      de: 'Was bedeutet das Akronym "ReAct" in einem ReAct-Agenten?',
    },
    options: [
      { en: 'Real-time Action Computation', de: 'Echtzeit-Aktionsberechnung' },
      { en: 'Recursive Agent Coordination', de: 'Rekursive Agentenkoordination' },
      { en: 'Reasoning + Acting', de: 'Reasoning + Acting' },
      { en: 'Retrieval-enhanced Action Trees', de: 'Retrieval-erweiterte Aktionsbäume' },
    ],
    correct: 2,
    explanation: {
      en: 'ReAct agents interleave Reasoning traces and Acting steps, letting the model think before taking actions.',
      de: 'ReAct-Agenten verschränken Reasoning-Schritte und Aktionen, damit das Modell denkt, bevor es handelt.',
    },
  },
  {
    q: {
      en: 'What is the PRIMARY purpose of a vector database in a RAG pipeline?',
      de: 'Was ist der HAUPTZWECK einer Vektordatenbank in einer RAG-Pipeline?',
    },
    options: [
      { en: 'Storing structured SQL tables for fast joins', de: 'Strukturierte SQL-Tabellen für schnelle Joins speichern' },
      { en: 'Caching LLM API responses to save cost', de: 'LLM-API-Antworten cachen, um Kosten zu sparen' },
      { en: 'Enabling fast semantic similarity search over embeddings', de: 'Schnelle semantische Ähnlichkeitssuche über Embeddings ermöglichen' },
      { en: 'Compressing model weights for deployment', de: 'Modellgewichte für den Einsatz komprimieren' },
    ],
    correct: 2,
    explanation: {
      en: 'Vector databases store embeddings and allow efficient nearest-neighbor (semantic) search to retrieve relevant context for the LLM.',
      de: 'Vektordatenbanken speichern Embeddings und ermöglichen effiziente semantische Ähnlichkeitssuche, um relevanten Kontext für das LLM abzurufen.',
    },
  },
  {
    q: {
      en: 'In an Agentic AI system, what does an "orchestrator" primarily do?',
      de: 'Was macht ein "Orchestrator" in einem Agentic-AI-System hauptsächlich?',
    },
    options: [
      { en: 'Manages GPU memory allocation across model layers', de: 'GPU-Speicherzuweisung über Modellschichten hinweg verwalten' },
      { en: 'Coordinates multiple agents and routes tasks between them', de: 'Mehrere Agenten koordinieren und Aufgaben zwischen ihnen verteilen' },
      { en: 'Fine-tunes the base model on domain data', de: 'Das Basismodell auf Domänendaten fine-tunen' },
      { en: 'Converts raw text into vector embeddings', de: 'Rohen Text in Vektor-Embeddings umwandeln' },
    ],
    correct: 1,
    explanation: {
      en: 'An orchestrator manages the flow between agents, decides which subagent handles which task, and assembles the final output.',
      de: 'Ein Orchestrator steuert den Ablauf zwischen Agenten, entscheidet, welcher Unteragent welche Aufgabe übernimmt, und assembliert das Endergebnis.',
    },
  },
  {
    q: {
      en: 'What problem does "tool calling" primarily solve for LLMs?',
      de: 'Welches Problem löst "Tool Calling" hauptsächlich für LLMs?',
    },
    options: [
      { en: 'Reducing inference latency on consumer hardware', de: 'Inferenzlatenz auf Consumer-Hardware reduzieren' },
      { en: 'Allowing models to act beyond their training data cutoff', de: 'Modellen ermöglichen, über ihren Trainings-Datenschnitt hinaus zu handeln' },
      { en: 'Improving model training efficiency with less compute', de: 'Modelltraining-Effizienz mit weniger Rechenleistung verbessern' },
      { en: 'Enabling multi-modal image understanding', de: 'Multimodale Bildverarbeitung ermöglichen' },
    ],
    correct: 1,
    explanation: {
      en: 'Tool calling lets LLMs execute functions (search, APIs, code) to get real-time data and perform actions they can\'t do from weights alone.',
      de: 'Tool Calling ermöglicht LLMs, Funktionen (Suche, APIs, Code) auszuführen, um Echtzeitdaten abzurufen und Aktionen durchzuführen, die rein aus Gewichten nicht möglich wären.',
    },
  },
  {
    q: {
      en: 'What is "context window poisoning" in multi-agent systems?',
      de: 'Was ist "Context Window Poisoning" in Multi-Agenten-Systemen?',
    },
    options: [
      { en: 'When the context fills up with irrelevant tokens, degrading reasoning quality', de: 'Wenn das Kontextfenster mit irrelevanten Tokens gefüllt wird und die Reasoning-Qualität sinkt' },
      { en: 'Injecting malware payloads through API tool calls', de: 'Malware-Payloads über API-Tool-Aufrufe einschleusen' },
      { en: 'Using stale or outdated embeddings in vector search', de: 'Veraltete Embeddings in der Vektorsuche verwenden' },
      { en: 'Overheating the GPU during long inference runs', de: 'GPU-Überhitzung bei langen Inferenzdurchläufen' },
    ],
    correct: 0,
    explanation: {
      en: 'When too many irrelevant tokens fill the context window, earlier important info gets lost or reasoning degrades — hence "poisoning".',
      de: 'Wenn zu viele irrelevante Tokens das Kontextfenster füllen, gehen wichtige frühere Informationen verloren oder das Reasoning verschlechtert sich — daher "Poisoning".',
    },
  },
  {
    q: {
      en: 'Which technique most directly reduces hallucinations in LLM outputs?',
      de: 'Welche Technik reduziert Halluzinationen in LLM-Ausgaben am direktesten?',
    },
    options: [
      { en: 'Increasing the model\'s temperature setting', de: 'Die Temperatur des Modells erhöhen' },
      { en: 'Using a larger batch size during inference', de: 'Eine größere Batch-Größe bei der Inferenz verwenden' },
      { en: 'Retrieval-Augmented Generation (RAG)', de: 'Retrieval-Augmented Generation (RAG)' },
      { en: 'Applying dropout regularization at inference time', de: 'Dropout-Regularisierung zur Inferenzzeit anwenden' },
    ],
    correct: 2,
    explanation: {
      en: 'RAG grounds the model\'s answers in retrieved documents, significantly reducing fabricated information compared to relying on weights alone.',
      de: 'RAG verankert die Antworten des Modells in abgerufenen Dokumenten und reduziert so erfundene Informationen erheblich.',
    },
  },
  {
    q: {
      en: 'What is the key difference between fine-tuning and RAG?',
      de: 'Was ist der wesentliche Unterschied zwischen Fine-Tuning und RAG?',
    },
    options: [
      { en: 'Fine-tuning retrieves documents; RAG updates model weights', de: 'Fine-Tuning ruft Dokumente ab; RAG aktualisiert Modellgewichte' },
      { en: 'Fine-tuning updates model weights; RAG retrieves documents at inference time', de: 'Fine-Tuning aktualisiert Modellgewichte; RAG ruft Dokumente zur Inferenzzeit ab' },
      { en: 'They are the same technique with different branding', de: 'Es ist dieselbe Technik mit unterschiedlichen Namen' },
      { en: 'Fine-tuning requires GPUs; RAG runs on CPU only', de: 'Fine-Tuning benötigt GPUs; RAG läuft nur auf CPUs' },
    ],
    correct: 1,
    explanation: {
      en: 'Fine-tuning bakes knowledge into model parameters. RAG leaves parameters unchanged and fetches relevant info dynamically at runtime.',
      de: 'Fine-Tuning verankert Wissen in Modellparametern. RAG lässt Parameter unverändert und holt relevante Infos dynamisch zur Laufzeit.',
    },
  },
  {
    q: {
      en: 'What does "chain-of-thought" (CoT) prompting primarily do?',
      de: 'Was bewirkt "Chain-of-Thought" (CoT) Prompting hauptsächlich?',
    },
    options: [
      { en: 'Chains multiple separate LLM models together in a pipeline', de: 'Mehrere separate LLM-Modelle in einer Pipeline verketten' },
      { en: 'Compresses the prompt to fit within smaller context windows', de: 'Den Prompt komprimieren, um in kleinere Kontextfenster zu passen' },
      { en: 'Encourages the model to show intermediate reasoning steps before answering', de: 'Das Modell ermutigen, Zwischenschritte zu zeigen, bevor es antwortet' },
      { en: 'Links the prompt directly to external database queries', de: 'Den Prompt direkt mit externen Datenbankabfragen verknüpfen' },
    ],
    correct: 2,
    explanation: {
      en: 'CoT prompting asks the model to reason step-by-step before giving a final answer, improving accuracy on complex tasks.',
      de: 'CoT-Prompting fordert das Modell auf, Schritt für Schritt zu denken, bevor es eine endgültige Antwort gibt, was die Genauigkeit bei komplexen Aufgaben verbessert.',
    },
  },
  {
    q: {
      en: 'In a multi-agent system, what best describes a "subagent"?',
      de: 'Was beschreibt einen "Subagenten" in einem Multi-Agenten-System am besten?',
    },
    options: [
      { en: 'A quantized, smaller version of the main orchestrator model', de: 'Eine quantisierte, kleinere Version des Haupt-Orchestratormodells' },
      { en: 'A specialized agent that executes tasks delegated by an orchestrator', de: 'Ein spezialisierter Agent, der vom Orchestrator delegierte Aufgaben ausführt' },
      { en: 'A background process that only handles logging and monitoring', de: 'Ein Hintergrundprozess, der nur Logging und Monitoring übernimmt' },
      { en: 'A cached copy of a previous successful agent response', de: 'Eine zwischengespeicherte Kopie einer früheren erfolgreichen Agentenantwort' },
    ],
    correct: 1,
    explanation: {
      en: 'Subagents are specialized workers that receive tasks from an orchestrator, execute them using tools or APIs, and return results — enabling modular, parallel workflows.',
      de: 'Subagenten sind spezialisierte Arbeiter, die Aufgaben vom Orchestrator erhalten, sie mit Tools oder APIs ausführen und Ergebnisse zurückliefern — für modulare, parallele Workflows.',
    },
  },
]

/* ── i18n strings ──────────────────────────────────────── */
const UI = {
  en: {
    tooltip:       "Don't click me...",
    introTitle:    'Think you know Agentic AI? 🎯',
    introBody:     '10 questions. No Googling. See where you really stand.',
    introBtn:      'Accept the challenge →',
    questionOf:    (cur: number, total: number) => `Question ${cur} of ${total}`,
    next:          'Next question →',
    scoreTitle:    (score: number, total: number) => `You got ${score} out of ${total}!`,
    scoreEmoji:    (score: number, total: number) => {
      const pct = score / total
      if (pct === 1)   return '🏆 Perfect score!'
      if (pct >= 0.8)  return '🔥 Impressive!'
      if (pct >= 0.6)  return '🧠 Solid knowledge!'
      if (pct >= 0.4)  return '📚 Keep learning!'
      return '😅 Better luck next time!'
    },
    scoreBody:     'New questions will be added soon — come back again!',
    restart:       'Play again',
    close:         'Close',
  },
  de: {
    tooltip:       'Klick mich nicht...',
    introTitle:    'Kennst du Agentic AI wirklich? 🎯',
    introBody:     '10 Fragen. Kein Googeln. Zeig, wo du wirklich stehst.',
    introBtn:      'Herausforderung annehmen →',
    questionOf:    (cur: number, total: number) => `Frage ${cur} von ${total}`,
    next:          'Nächste Frage →',
    scoreTitle:    (score: number, total: number) => `${score} von ${total} richtig!`,
    scoreEmoji:    (score: number, total: number) => {
      const pct = score / total
      if (pct === 1)   return '🏆 Perfekt!'
      if (pct >= 0.8)  return '🔥 Beeindruckend!'
      if (pct >= 0.6)  return '🧠 Solides Wissen!'
      if (pct >= 0.4)  return '📚 Weiter lernen!'
      return '😅 Viel Glück beim nächsten Mal!'
    },
    scoreBody:     'Neue Fragen kommen bald — schau wieder vorbei!',
    restart:       'Nochmal spielen',
    close:         'Schließen',
  },
}

/* ── Helpers ───────────────────────────────────────────── */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/* ── Component ─────────────────────────────────────────── */
export function AIQuiz({ lang }: AIQuizProps) {
  const t = UI[lang]

  /* popup state */
  const [isOpen,          setIsOpen]          = useState(false)
  const [showIntro,       setShowIntro]       = useState(true)
  const [questions,       setQuestions]       = useState<Question[]>([])
  const [currentIdx,      setCurrentIdx]      = useState(0)
  const [selected,        setSelected]        = useState<number | null>(null)
  const [score,           setScore]           = useState(0)
  const [isComplete,      setIsComplete]      = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  /* floating-button attention state */
  const [showTooltip,     setShowTooltip]     = useState(false)
  const [autoPulse,       setAutoPulse]       = useState(false)
  const tooltipTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pulseTimerRef   = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* shuffle questions once on mount */
  useEffect(() => {
    setQuestions(shuffle(QUESTIONS))
  }, [])

  /* auto-pulse + tooltip after 10 s (only once, fires after loader is done) */
  useEffect(() => {
    pulseTimerRef.current = setTimeout(() => {
      if (!isOpen) {
        setAutoPulse(true)
        setShowTooltip(true)
        tooltipTimerRef.current = setTimeout(() => setShowTooltip(false), 7000)
      }
    }, 10000)
    return () => {
      if (pulseTimerRef.current)   clearTimeout(pulseTimerRef.current)
      if (tooltipTimerRef.current) clearTimeout(tooltipTimerRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const openQuiz = () => {
    setIsOpen(true)
    setAutoPulse(false)
    setShowTooltip(false)
  }

  const closeQuiz = () => setIsOpen(false)

  const handleSelect = useCallback((idx: number) => {
    if (selected !== null) return   // already answered
    setSelected(idx)
    setShowExplanation(true)
    if (idx === questions[currentIdx].correct) {
      setScore(s => s + 1)
    }
  }, [selected, questions, currentIdx])

  const handleNext = () => {
    const next = currentIdx + 1
    if (next >= questions.length) {
      setIsComplete(true)
    } else {
      setCurrentIdx(next)
      setSelected(null)
      setShowExplanation(false)
    }
  }

  const handleRestart = () => {
    setQuestions(shuffle(QUESTIONS))
    setCurrentIdx(0)
    setSelected(null)
    setScore(0)
    setIsComplete(false)
    setShowExplanation(false)
    setShowIntro(true)
  }

  const q = questions[currentIdx]

  return (
    <>
      {/* ── Floating brain button ── */}
      <div className="aiq-fab-wrap">
        {showTooltip && (
          <div className="aiq-fab-tooltip" role="tooltip">
            {t.tooltip}
          </div>
        )}
        <button
          id="aiq-fab-btn"
          className={`aiq-fab${autoPulse ? ' aiq-fab--pulse' : ''}`}
          onClick={openQuiz}
          aria-label="Open AI Quiz"
          aria-haspopup="dialog"
        >
          🧠
        </button>
      </div>

      {/* ── Popup ── */}
      {isOpen && (
        <div className="aiq-backdrop" onClick={closeQuiz} role="presentation">
          <div
            className="aiq-panel"
            role="dialog"
            aria-modal="true"
            aria-label="AI Quiz"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="aiq-header">
              <span className="aiq-header-icon">🧠</span>
              <span className="aiq-header-label">AI Quiz</span>
              <button
                className="aiq-close"
                onClick={closeQuiz}
                aria-label={t.close}
              >
                ✕
              </button>
            </div>

            {/* ── Intro screen ── */}
            {showIntro && (
              <div className="aiq-intro aiq-screen">
                <h2 className="aiq-intro-title">{t.introTitle}</h2>
                <p className="aiq-intro-body">{t.introBody}</p>
                <button
                  className="aiq-btn-primary"
                  onClick={() => setShowIntro(false)}
                >
                  {t.introBtn}
                </button>
              </div>
            )}

            {/* ── Quiz screen ── */}
            {!showIntro && !isComplete && q && (
              <div className="aiq-quiz aiq-screen">
                <div className="aiq-progress-wrap">
                  <div
                    className="aiq-progress-bar"
                    style={{ width: `${((currentIdx) / questions.length) * 100}%` }}
                  />
                </div>
                <p className="aiq-counter">
                  {t.questionOf(currentIdx + 1, questions.length)}
                </p>
                <h3 className="aiq-question">{q.q[lang]}</h3>

                <div className="aiq-options">
                  {q.options.map((opt, i) => {
                    let cls = 'aiq-option'
                    if (selected !== null) {
                      if (i === q.correct)  cls += ' aiq-option--correct'
                      else if (i === selected) cls += ' aiq-option--wrong'
                      else                  cls += ' aiq-option--dim'
                    }
                    return (
                      <button
                        key={i}
                        className={cls}
                        onClick={() => handleSelect(i)}
                        disabled={selected !== null}
                        id={`aiq-option-${i}`}
                      >
                        <span className="aiq-option-letter">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="aiq-option-text">{opt[lang]}</span>
                        {selected !== null && i === q.correct && (
                          <span className="aiq-badge">✓</span>
                        )}
                        {selected !== null && i === selected && i !== q.correct && (
                          <span className="aiq-badge">✗</span>
                        )}
                      </button>
                    )
                  })}
                </div>

                {showExplanation && (
                  <div className="aiq-explanation">
                    <span className="aiq-explanation-icon">💡</span>
                    <p>{q.explanation[lang]}</p>
                  </div>
                )}

                {selected !== null && (
                  <button className="aiq-btn-primary" onClick={handleNext}>
                    {t.next}
                  </button>
                )}
              </div>
            )}

            {/* ── Score screen ── */}
            {isComplete && (
              <div className="aiq-score aiq-screen">
                <div className="aiq-score-ring">
                  <span className="aiq-score-num">{score}</span>
                  <span className="aiq-score-denom">/{questions.length}</span>
                </div>
                <h2 className="aiq-score-title">
                  {t.scoreTitle(score, questions.length)}
                </h2>
                <p className="aiq-score-emoji">
                  {t.scoreEmoji(score, questions.length)}
                </p>
                <p className="aiq-score-body">{t.scoreBody}</p>
                <button className="aiq-btn-primary" onClick={handleRestart}>
                  {t.restart}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
