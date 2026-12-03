import { PipelineExplorer } from "./PipelineExplorer";

export function Pipelines() {
  return (
    <section id="pipelines" className="section" aria-labelledby="pipelines-title">
      <div className="wrap">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Pipelines</p>
            <h2 id="pipelines-title" className="h-section mt-3">How the work <span className="grad-text grad-ocean">was built.</span></h2>
          </div>
          <p className="lede">Each result, from raw data to the final test. Pick one.</p>
        </div>
        <div className="reveal mt-10"><PipelineExplorer /></div>
      </div>
    </section>
  );
}
