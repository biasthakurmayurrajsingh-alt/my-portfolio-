import { useState } from 'react'
import { ArrowRight, BookOpen, Database, GitBranch, ShieldCheck, Workflow } from 'lucide-react'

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

export default function ArchitectureWalkthrough() {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  const last = active === stages.length - 1

  return (
    <section id="architecture" className="section section-tint" aria-labelledby="architecture-title">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">Interactive architecture</p>
          <h2 id="architecture-title">Healthcare knowledge assistant</h2>
        </div>
        <div className="architecture-walkthrough">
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
