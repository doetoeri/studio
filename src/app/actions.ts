"use server";

import { suggestAdditionalTaskRoles } from '@/ai/flows/suggest-additional-task-roles';
import type { SuggestAdditionalTaskRolesInput, SuggestAdditionalTaskRolesOutput } from '@/ai/flows/suggest-additional-task-roles';
import { initialUsers } from '@/lib/data';

export async function getTaskSuggestions(
    prevState: { recommendations?: SuggestAdditionalTaskRolesOutput, error?: string },
    formData: FormData
): Promise<{ recommendations?: SuggestAdditionalTaskRolesOutput, error?: string }> {
  const taskDescription = formData.get('taskDescription') as string;

  if (!taskDescription) {
    return { error: 'Task description is required.' };
  }
  
  try {
    const staffAvailability: SuggestAdditionalTaskRolesInput['staffAvailability'] = initialUsers.map(user => ({
      staffName: user.name,
      currentWorkload: user.currentWorkload,
      skills: user.skills,
    }));
  
    const input: SuggestAdditionalTaskRolesInput = {
      taskDescription,
      staffAvailability,
    };
  
    const recommendations = await suggestAdditionalTaskRoles(input);
  
    return { recommendations };

  } catch (error) {
    console.error(error);
    return { error: 'Failed to get suggestions from AI. Please try again.' };
  }
}
