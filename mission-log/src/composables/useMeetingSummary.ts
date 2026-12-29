import { useRequirement } from '@/composables/useRequirement'
import { useTask } from '@/composables/useTask'
import { generateMeetingSummary, type MeetingSummaryInput } from '@/helpers/meetingSummary'

type MeetingSummaryDraft = Omit<MeetingSummaryInput, 'requirements' | 'tasks'> & {
  id?: string
  projectId: string | null
}

export function useMeetingSummary() {
  const { getRequirements } = useRequirement()
  const { getTasks } = useTask()

  const loadMeetingWork = async (projectId: string | null, meetingId?: string) => {
    if (!projectId || !meetingId) {
      return { requirements: [], tasks: [] }
    }

    const [requirementsResult, tasksResult] = await Promise.all([
      getRequirements(projectId, meetingId),
      getTasks({ projectId, meetingId }),
    ])

    return {
      requirements: requirementsResult.success && requirementsResult.data ? requirementsResult.data : [],
      tasks: tasksResult.success && tasksResult.data ? tasksResult.data : [],
    }
  }

  const buildMeetingSummary = async (meeting: MeetingSummaryDraft) => {
    const work = await loadMeetingWork(meeting.projectId, meeting.id)
    return generateMeetingSummary({
      ...meeting,
      requirements: work.requirements,
      tasks: work.tasks,
    })
  }

  return {
    buildMeetingSummary,
  }
}
