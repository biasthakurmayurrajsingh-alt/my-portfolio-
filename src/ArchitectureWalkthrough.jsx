import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Check, Compass, Crosshair, Database, GitBranch, ShieldCheck, Workflow } from 'lucide-react'

const stages = [
  {
    title: 'Ingest & index', icon: Database, tools: 'Azure Data Factory · Databricks · Amazon S3',
    description: 'Prepare documents with OCR and metadata enrichment, then index chunks for retrieval.',
    example: 'A synthetic policy document is prepared and indexed alongside related guidance.',
  },
  {
    title: 'Receive request', icon: ShieldCheck, tools: 'FastAPI · OAuth 2.0 · RBAC',
    description: 'Validate the request and check access before passing it to the workflow.',
    example: 'An authorized user asks where to find the document-review checklist.',
  },
  {
    title: 'Retrieve evidence', icon: BookOpen, tools: 'Pinecone · GraphRAG · Reranking',
    description: 'Combine hybrid search, metadata filters, and related entities to surface relevant passages.',
    example: 'The checklist and related policy sections are retrieved as supporting evidence.',
  },
  {
    title: 'Route & compose', icon: Workflow, tools: 'LangGraph · LangChain · MCP · A2A',
    description: 'The supervisor routes work to specialized agents and carries context between steps.',
    example: 'The workflow drafts a response grounded in the retrieved passages.',
  },
  {
    title: 'Review & monitor', icon: GitBranch, tools: 'Human approvals · DeepEval · LangSmith · CloudWatch',
    description: 'Pause for approval when required. Trace execution and evaluate response groundedness.',
    example: 'A request requiring approval is held for a reviewer. Evaluation checks whether the draft is supported by its sources.',
  },
]

const projectFlows = [
  { title: 'Healthcare knowledge assistant', platform: 'AWS + Azure', steps: stages.map(({ title, description }) => [title, description]) },
  {
    title: 'Financial fraud detection',
    platform: 'Google Cloud',
    steps: [
      ['Ingest transactions', 'Use Pub/Sub and BigQuery to bring in transaction data.'],
      ['Build features', 'Prepare model inputs from transaction data.'],
      ['Train & tune', 'Compare XGBoost with baseline models and adjust the alert threshold.'],
      ['Score transactions', 'Serve fraud scores through Vertex AI Endpoints and GKE.'],
      ['Monitor drift', 'Watch feature drift and inference failures to guide retraining.'],
    ],
  },
  {
    title: 'Public-sector predictive analytics',
    platform: 'Microsoft Azure',
    steps: [
      ['Ingest & validate', 'Use Databricks and PySpark to prepare and validate source data.'],
      ['Build features', 'Transform validated inputs into features for modeling.'],
      ['Train & evaluate', 'Use Azure ML and compare models through cross-validation and A/B testing.'],
      ['Deliver predictions', 'Run batch inference and integrate predictions into government workflows.'],
      ['Monitor services', 'Track API latency and inference behavior with Azure Monitor and Application Insights.'],
    ],
  },
]

function ProjectExplorer() {
  const scrollRoute = useRef(null)
  const [projectIndex, setProject] = useState(0)
  const [stageIndex, setStage] = useState(0)
  const [visited, setVisited] = useState({ 0: [0] })
  const project = projectFlows[projectIndex]
  const [title, description] = project.steps[stageIndex]
  const completed = visited[projectIndex]?.length ?? 0
  const last = stageIndex === project.steps.length - 1

  const openStage = useCallback((projectId, stageId) => {
    setProject(projectId)
    setStage(stageId)
    setVisited((previous) => ({
      ...previous,
      [projectId]: [...new Set([...(previous[projectId] ?? []), stageId])],
    }))
  }, [])

  useEffect(() => {
    const route = scrollRoute.current
    if (!route || !('IntersectionObserver' in window)) return

    const stagesOnRoute = route.querySelectorAll('[data-stage]')
    let observer

    function observeRoute() {
      observer?.disconnect()
      const viewport = window.innerHeight
      const upper = Math.round(viewport * 0.42)
      const lower = Math.round(viewport * 0.54)

      observer = new IntersectionObserver((entries) => {
        const entering = entries.find((entry) => entry.isIntersecting)
        if (entering) {
          const { project, stage } = entering.target.dataset
          openStage(Number(project), Number(stage))
        }
      }, { rootMargin: `-${upper}px 0px -${lower}px 0px` })

      stagesOnRoute.forEach((stage) => observer.observe(stage))
    }

    observeRoute()
    window.addEventListener('resize', observeRoute)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeRoute)
    }
  }, [openStage])

  return (
    <div className="explorer-journey">
      <div className="project-explorer">
        <div className="explorer-heading">
          <div><p className="eyebrow"><Compass size={16} aria-hidden="true" /> Architecture explorer</p><h3>Choose a mission</h3></div>
          <p>Scroll to follow each project automatically, or pick a stage yourself.</p>
        </div>
        <div className="mission-picker" aria-label="Choose a project">
          {projectFlows.map(({ title, platform }, index) => (
            <button type="button" key={title} aria-pressed={projectIndex === index} onClick={() => openStage(index, 0)}>
              <span>{platform}</span><strong>{title}</strong>
              {visited[index]?.length === projectFlows[index].steps.length && <Check size={18} aria-label="Explored" />}
            </button>
          ))}
        </div>
        <div className="mission-map">
          <div className="mission-map-header">
            <h4>{project.title}</h4>
            <div className="mission-progress"><progress aria-label="Stages explored" value={completed} max={project.steps.length} /><span>{completed}/{project.steps.length} explored</span></div>
          </div>
          <ol className="mission-route" aria-label="Mission stages">
            {project.steps.map(([label], index) => (
              <li key={label} data-visited={visited[projectIndex]?.includes(index) ?? false}>
                <button type="button" aria-current={index === stageIndex ? 'step' : undefined} aria-controls="mission-detail" onClick={() => openStage(projectIndex, index)}>
                  <span className="mission-marker">{index + 1}</span><span>{label}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mission-readout">
            <div id="mission-detail" aria-live="polite" aria-atomic="true">
              <p className="eyebrow"><Crosshair size={16} aria-hidden="true" /> Stage {stageIndex + 1} of {project.steps.length}</p>
              <h4>{title}</h4><p>{description}</p>
            </div>
            <button type="button" className="button button-primary" onClick={() => {
              if (last) openStage((projectIndex + 1) % projectFlows.length, 0)
              else openStage(projectIndex, stageIndex + 1)
            }}>{last ? 'Next mission' : 'Advance to next stage'} <ArrowRight size={17} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <div className="explorer-scroll-route" ref={scrollRoute} aria-label="Scroll through project stages">
        {projectFlows.map(({ title, platform, steps }, projectId) => (
          <section className="explorer-route-project" key={title}>
            <p className="eyebrow">{platform}</p>
            <h4>{title}</h4>
            <ol>
              {steps.map(([label, description], stageId) => (
                <li key={label} data-project={projectId} data-stage={stageId} data-active={projectId === projectIndex && stageId === stageIndex}>
                  <span className="eyebrow">Stage {stageId + 1}</span>
                  <strong>{label}</strong>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}

function FlowchartCollection() {
  const [visible, setVisible] = useState(false)

  return (
    <div className="flowchart-collection">
      <div className="flowchart-header">
        <div>
          <h3>Project flowcharts</h3>
          <p>Compare how three projects move from inputs to production.</p>
        </div>
        <button type="button" className="button button-primary" aria-expanded={visible} aria-controls="project-flowcharts" onClick={() => setVisible(!visible)}>
          {visible ? 'Hide flowcharts' : 'Show all flowcharts'}
        </button>
      </div>
      <div id="project-flowcharts" hidden={!visible}>
        {projectFlows.map(({ title, platform, steps }) => (
          <article className="project-flowchart" key={title}>
            <p className="eyebrow">{platform}</p>
            <h4>{title}</h4>
            <ol aria-label={title + ' flowchart'}>
              {steps.map(([label, description]) => (
                <li key={label}>
                  <details>
                    <summary>{label}</summary>
                    <p>{description}</p>
                  </details>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function ArchitectureWalkthrough() {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  const last = active === stages.length - 1

  return (
    <section id="architecture" className="section section-tint" aria-labelledby="architecture-title">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">Interactive architecture</p>
          <h2 id="architecture-title">Explore my system designs</h2>
        </div>
        <ProjectExplorer />
        <FlowchartCollection />
        <div className="architecture-walkthrough">
          <h3>Healthcare knowledge assistant</h3>
          <p>Follow a synthetic request through a simplified view of the AWS and Azure architecture.</p>
          <ol className="architecture-stages" aria-label="Architecture stages">
            {stages.map(({ title, icon: Icon }, index) => (
              <li key={title}>
                <button type="button" aria-pressed={active === index} aria-controls="architecture-detail" onClick={() => setActive(index)}>
                  <Icon size={20} aria-hidden="true" />
                  {title}
                </button>
              </li>
            ))}
          </ol>
          <div className="architecture-detail" id="architecture-detail" aria-live="polite" aria-atomic="true">
            <div>
              <p className="eyebrow">Stage {active + 1} of {stages.length}</p>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
              <p className="architecture-tools">{stage.tools}</p>
            </div>
            <div className="architecture-example">
              <h4>Example request</h4>
              <p>{stage.example}</p>
            </div>
          </div>
          <button type="button" className="button button-primary architecture-next" onClick={() => setActive(last ? 0 : active + 1)}>
            {last ? 'Start over' : 'Next stage'} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
