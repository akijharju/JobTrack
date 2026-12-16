// Relative dates keep the example deadlines in the future.
function dateInDays(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)

  // Build the date from local parts because toISOString() would use UTC.
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// All companies and postings are fictional.
export const demoJobs = [
  {
    id: 1,
    company: 'Malliverkko Oy',
    title: 'Junior Full Stack Developer',
    status: 'rejected',
    priority: 'low',
    match_level: 'partial',
    location: 'Etätyö',
    url: 'https://example.com/jobs/full-stack',
    deadline: dateInDays(-20),
    notes: 'Valittiin kokeneempi hakija. Pyysin palautetta.',
  },
  {
    id: 2,
    company: 'Testitehdas Oy',
    title: 'BI-analyytikko, harjoittelija',
    status: 'applied',
    priority: 'normal',
    match_level: 'strong',
    location: 'Tampere',
    url: 'https://example.com/jobs/bi-trainee',
    deadline: dateInDays(4),
    notes: 'Power BI ja DAX tuttuja. Hakemus lähetetty.',
  },
  {
    id: 3,
    company: 'Demo Data Oy',
    title: 'Junior Data Engineer',
    status: 'interview',
    priority: 'high',
    match_level: 'strong',
    location: 'Tampere / hybridi',
    url: 'https://example.com/jobs/data-engineer',
    deadline: dateInDays(9),
    notes: 'Haastattelu sovittu.\nKertaa dbt-testit ja tähtimalli.',
  },
  {
    id: 4,
    company: 'Esimerkki Analytics Oy',
    title: 'Machine Learning Engineer',
    status: 'interested',
    priority: 'high',
    match_level: 'stretch',
    location: 'Helsinki / etätyö',
    url: 'https://example.com/jobs/ml-engineer',
    deadline: dateInDays(16),
    notes: 'Vaatii kokemusta mallien viemisestä tuotantoon.',
  },
  {
    id: 5,
    company: 'Kuvitteellinen Kunta',
    title: 'Data-asiantuntija',
    status: 'interested',
    priority: 'normal',
    match_level: null,
    location: 'Pirkanmaa',
    url: 'https://example.com/jobs/data-specialist',
    deadline: null,
    notes: null,
  },
]
