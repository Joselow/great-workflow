import dayjs from 'dayjs'

import { MEETING_PLATFORM_OPTIONS, type MeetingIssue } from '@/interfaces/meeting'

export interface MeetingSummaryInput {
  title: string
  projectName: string
  date: string
  estimatedDuration: number
  topicStatus: string
  objective: string
  issues: MeetingIssue[]
  participants: string
  nextSteps: { description: string }[]
  additionalInfo: string | null
  platform: string | null
  meetingUrl: string | null
  accessDetails: string | null
  duration: number | null
  executed: boolean
  objectiveAchieved: boolean | null
  summary: string | null
  lessons: string | null
  requirements: { name: string }[]
  tasks: { name: string; completed: boolean }[]
}

const summaryWhen = (value: string) => {
  const date = dayjs(value)
  if (!date.isValid()) return ''

  const meridiem = date.hour() < 12 ? 'a. m.' : 'p. m.'
  return `${date.format('DD/MM/YYYY')} · ${date.format('h:mm')} ${meridiem}`
}

const textBlock = (value: string) => value.trim() || '-'

const optionalText = (value: string | null | undefined) => value?.trim() ?? ''

const bulletBlock = (lines: string[]) => {
  const items = lines.map((line) => line.trim()).filter(Boolean)
  if (!items.length) return '-'

  return items
    .map((line) => (line.startsWith('-') ? line : `- ${line}`))
    .join('\n')
}

const platformLabel = (value: string | null) => {
  const platform = value?.trim() ?? ''
  if (!platform) return ''
  return MEETING_PLATFORM_OPTIONS.find((option) => option.value === platform)?.label ?? platform
}

const durationLabel = (seconds: number) => {
  const total = Math.max(0, Math.round(seconds))
  const minutes = Math.floor(total / 60)
  const rest = total % 60

  if (!minutes) return `${rest} s`
  if (!rest) return `${minutes} min`
  return `${minutes} min ${rest} s`
}

const objectiveLabel = (value: boolean | null) => {
  if (value === true) return 'Sí'
  if (value === false) return 'No'
  return 'Sin calificar'
}

export const generateMeetingSummary = (meeting: MeetingSummaryInput) => {
  const title = meeting.title.trim()
  const project = meeting.projectName.trim()
  const headingName = project ? `Reunión ${title} - ${project}` : `Reunión ${title}`
  const when = meeting.date ? summaryWhen(meeting.date) : ''
  const estimated = Number(meeting.estimatedDuration) || 0

  const section = (label: string, body: string) => [`*${label}:*`, body]
  const sectionLine = (label: string, body: string) => [`*${label}:* ${body}`]

  const nextSteps = meeting.nextSteps
    .map((step) => step.description.trim())
    .filter(Boolean)
  const requirements = meeting.requirements
    .map((item) => item.name.trim())
    .filter(Boolean)
  const tasks = meeting.tasks
    .map((task) => {
      const name = task.name.trim()
      if (!name) return ''
      return `${name} (${task.completed ? 'hecha' : 'pendiente'})`
    })
    .filter(Boolean)

  const additionalInfo = optionalText(meeting.additionalInfo)
  const platform = platformLabel(meeting.platform)
  const meetingUrl = optionalText(meeting.meetingUrl)
  const accessDetails = optionalText(meeting.accessDetails)
  const summary = optionalText(meeting.summary)
  const lessons = optionalText(meeting.lessons)

  const lines = [
    `*_${headingName}_*`,
    when,
    '',
    ...section('Estado', textBlock(meeting.topicStatus)),
    '',
    ...section('Objetivo', textBlock(meeting.objective)),
    '',
    ...section('Agenda', bulletBlock(meeting.issues.map((item) => item.name))),
    '',
    ...sectionLine('Participantes', textBlock(meeting.participants)),
  ]

  if (additionalInfo) lines.push('', ...section('Información adicional', additionalInfo))
  if (requirements.length) lines.push('', ...section('Requerimientos', bulletBlock(requirements)))
  if (tasks.length) lines.push('', ...section('Tareas', bulletBlock(tasks)))
  if (nextSteps.length) lines.push('', ...section('Siguientes pasos', bulletBlock(nextSteps)))

  const logistics = [
    platform ? sectionLine('Plataforma', platform)[0] : '',
    meetingUrl ? sectionLine('Enlace', meetingUrl)[0] : '',
    accessDetails ? sectionLine('Acceso', accessDetails)[0] : '',
  ].filter(Boolean)

  if (logistics.length) lines.push('', ...logistics)

  lines.push(
    '',
    ...sectionLine('Duración estimada', `${estimated} min`),
  )

  if (meeting.duration != null) {
    lines.push(...sectionLine('Duración real', durationLabel(meeting.duration)))
  }

  lines.push(
    ...sectionLine('Ejecutada', meeting.executed ? 'Sí' : 'No'),
    ...sectionLine('Objetivo logrado', objectiveLabel(meeting.objectiveAchieved)),
  )

  if (summary) lines.push('', ...section('Cómo se desarrolló', summary))
  if (lessons) lines.push('', ...section('Lecciones', lessons))

  return lines.join('\n')
}
