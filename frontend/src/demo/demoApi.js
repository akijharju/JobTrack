// Reuse the backend's own rules so the demo accepts and rejects the same input.
import {
  validateJob,
  validateJobQuery,
} from '../../../backend/jobValidation.js'
import {
  validateImport,
  buildImportPreview,
} from '../../../backend/jobImport.js'
import { demoJobs } from './demoJobs.js'

const priorityOrder = { high: 1, normal: 2, low: 3 }

// Jobs live only in memory, so reloading the page restores the examples.
let jobs = structuredClone(demoJobs)
let nextId = Math.max(...jobs.map((job) => job.id)) + 1

// Match the errors thrown by the real apiRequest.
function fail(status, message) {
  const error = new Error(message)
  error.status = status
  throw error
}

function checked(validation) {
  if (validation.error) fail(400, validation.error)
  return validation
}

function addJob(values) {
  const job = { id: nextId, ...values }
  nextId += 1
  jobs.push(job)
  return job
}

function listJobs(searchParams) {
  const { status, sort } = checked(
    validateJobQuery(Object.fromEntries(searchParams)),
  ).value

  return jobs
    .filter((job) => status === null || job.status === status)
    .sort((a, b) => (
      (sort === 'priority'
        ? priorityOrder[a.priority] - priorityOrder[b.priority]
        : 0)
      || b.id - a.id
    ))
}

function previewImport(body) {
  const { rows } = checked(validateImport(body))
  return buildImportPreview(rows, jobs.map((job) => job.url))
}

function saveImport(body) {
  const preview = previewImport(body)

  // Like the server, reject the whole selection if any row is invalid.
  if (preview.summary.invalid > 0) {
    fail(400, 'Korjaa virheelliset työpaikat ennen tallennusta.')
  }

  const readyRows = preview.rows.filter((row) => row.status === 'ready')
  readyRows.forEach((row) => addJob(row.job))

  return {
    summary: {
      imported: readyRows.length,
      duplicate: preview.summary.duplicate,
    },
  }
}

function handleRequest(method, path, body) {
  const { pathname, searchParams } = new URL(path, 'http://demo.invalid')

  switch (`${method} ${pathname}`) {
    case 'GET /jobs':
      return listJobs(searchParams)
    case 'POST /jobs':
      return addJob(checked(validateJob(body)).value)
    case 'POST /job-import/preview':
      return previewImport(body)
    case 'POST /job-import/save':
      return saveImport(body)
  }

  const id = Number(pathname.match(/^\/jobs\/(\d+)$/)?.[1])
  const index = jobs.findIndex((job) => job.id === id)

  if (method === 'PUT') {
    const { value } = checked(validateJob(body))
    if (index === -1) fail(404, 'Työpaikkaa ei löytynyt.')
    jobs[index] = { id, ...value }
    return jobs[index]
  }

  if (method === 'DELETE') {
    if (index === -1) fail(404, 'Työpaikkaa ei löytynyt.')
    jobs.splice(index, 1)
    return { message: 'Työpaikka poistettu.' }
  }

  return fail(404, 'Toiminto ei ole käytössä demossa.')
}

// Replaces src/api.js in demo builds; see the aliases in vite.config.js.
export async function apiRequest(path, { method = 'GET', body } = {}) {
  // Return copies so the UI cannot change the stored jobs directly.
  return structuredClone(handleRequest(method, path, body))
}
