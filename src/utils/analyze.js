function uid(){
  return 'id_' + Math.random().toString(36).slice(2,9)
}

const CATEGORIES = {
  coreCS: ['DSA','OOP','DBMS','OS','Networks'],
  languages: ['Java','Python','JavaScript','TypeScript','C','C++','C#','Go'],
  web: ['React','Next.js','Node.js','Express','REST','GraphQL'],
  data: ['SQL','MongoDB','PostgreSQL','MySQL','Redis'],
  cloud: ['AWS','Azure','GCP','Docker','Kubernetes','CI/CD','Linux'],
  testing: ['Selenium','Cypress','Playwright','JUnit','PyTest']
}

function extract(jd){
  const found = {coreCS:[],languages:[],web:[],data:[],cloud:[],testing:[],other:[]}
  const text = jd.toLowerCase()
  Object.keys(CATEGORIES).forEach(cat=>{
    CATEGORIES[cat].forEach(kw=>{
      if(text.includes(kw.toLowerCase())){
        found[cat].push(kw)
      }
    })
  })
  return found
}

function ensureDefaults(found){
  const empty = Object.values(found).every(arr=>arr.length===0)
  if(empty){
    found.other = ['Communication','Problem solving','Basic coding','Projects']
  }
  return found
}

function buildChecklist(found){
  const rounds = [
    {roundTitle:'Round 1: Aptitude / Basics', items:['Math basics','Time management','Basic coding problems','Reading JD','Mock timed tests','Communication basics']},
    {roundTitle:'Round 2: DSA + Core CS', items:['Array & string problems','Linked lists & trees','OOP fundamentals','DBMS queries','System fundamentals']},
    {roundTitle:'Round 3: Tech interview (projects + stack)', items:['Project walkthrough','Design decisions','Stack deep-dive','APIs & infra','Deployment notes']},
    {roundTitle:'Round 4: Managerial / HR', items:['Behavioral stories','Strengths & weaknesses','Salary & notice','Company research','Mock HR chat']}
  ]
  // adapt based on skills
  if(found.web.length) rounds[2].items.unshift('Frontend architecture review')
  if(found.cloud.length) rounds[2].items.push('Deployment & infra discussion')
  return rounds
}

function build7DayPlan(found){
  const plan = [
    {day:1,focus:'Basics', tasks:['Math basics','Environment setup']},
    {day:2,focus:'Core CS', tasks:['OOP review','DBMS queries']},
    {day:3,focus:'DSA', tasks:['Arrays & Strings practice']},
    {day:4,focus:'DSA', tasks:['Dynamic Programming practice']},
    {day:5,focus:'Project alignment', tasks:['Resume update','Project writeups']},
    {day:6,focus:'Mock interviews', tasks:['Timed mock test','Behavioral prep']},
    {day:7,focus:'Revision', tasks:['Weak topics review','Summary notes']}
  ]
  if(found.web.length) plan[5].tasks.unshift('Frontend system design revision')
  if(found.cloud.length) plan[4].tasks.push('Cloud infra notes')
  return plan
}

function buildQuestions(found){
  const q = []
  if(found.data.includes('SQL') || found.data.includes('MySQL') || found.data.includes('PostgreSQL')) q.push('Explain indexing and when it helps.')
  if(found.web.includes('React')) q.push('Explain state management options in React and when to use each.')
  if(found.coreCS.includes('DSA')) q.push('How would you optimize search in sorted data?')
  if(found.cloud.length) q.push('Describe a CI/CD pipeline you designed or would design for deployment.')
  if(found.languages.includes('Python')) q.push('Discuss Python memory model and common optimization tips.')
  while(q.length < 10) q.push('Describe a complex problem you solved and your approach.')
  return q.slice(0,10)
}

export default function analyzeJD({company='', role='', jdText=''}){
  const id = uid()
  const createdAt = new Date().toISOString()
  const extracted = ensureDefaults(extract(jdText))

  const baseStart = 35
  let base = baseStart
  // +5 per detected category
  Object.keys(extracted).forEach(cat=>{ if(extracted[cat] && extracted[cat].length) base += 5 })
  if(company) base += 10
  if(role) base += 10
  if(jdText.length > 800) base += 10
  if(base > 100) base = 100

  const checklist = buildChecklist(extracted)
  const plan7Days = build7DayPlan(extracted)
  const questions = buildQuestions(extracted)

  const roundMapping = checklist.map(r=>({roundTitle:r.roundTitle, focusAreas:r.items.slice(0,3), whyItMatters:'This round evaluates core competencies aligned with the role.'}))

  return {
    id, createdAt, company: company||'', role: role||'', jdText,
    extractedSkills: extracted,
    roundMapping,
    checklist,
    plan7Days,
    questions,
    baseScore: base,
    skillConfidenceMap: {},
    finalScore: base,
    updatedAt: createdAt
  }
}
