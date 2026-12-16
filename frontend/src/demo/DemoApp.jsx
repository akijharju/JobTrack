import App from '../App.jsx'
import { demoJobs } from './demoJobs.js'
import exampleImportUrl from './example-import.json?url&no-inline'
import './demo.css'

// Match the API's default order: newest first.
const demo = {
  session: { token: null, user: { username: 'demo' } },
  jobs: demoJobs.toReversed(),
}

// The banner is in English because the demo is linked from an English portfolio.
export default function DemoApp() {
  return (
    <>
      <aside className="demo-banner" lang="en" aria-label="About this demo">
        <p>
          <strong>Demo with made-up data.</strong>
          {' '}The interface is in Finnish. There is no backend here: changes
          stay in this browser tab and disappear when you reload the page.
        </p>
        <p>
          <a href="https://akijharju.github.io/projects/jobtrack.html">
            About the project
          </a>
          <a href={exampleImportUrl} download="example-import.json">
            Example file for the JSON import
          </a>
        </p>
      </aside>
      <App demo={demo} />
    </>
  )
}
