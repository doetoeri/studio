'use server';

/**
 * @fileOverview An AI agent that suggests staff members for additional tasks based on their workload and skillset.
 *
 * - suggestAdditionalTaskRoles - A function that suggests staff members for additional tasks.
 * - SuggestAdditionalTaskRolesInput - The input type for the suggestAdditionalTaskRoles function.
 * - SuggestAdditionalTaskRolesOutput - The return type for the suggestAdditionalTaskRoles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAdditionalTaskRolesInputSchema = z.object({
  taskDescription: z.string().describe('Description of the additional task.'),
  staffAvailability: z.array(z.object({
    staffName: z.string().describe('Name of the staff member.'),
    currentWorkload: z.string().describe('Current workload of the staff member.'),
    skills: z.array(z.string()).describe('Skills of the staff member.'),
  })).describe('Array of staff members with their current workload and skills.'),
});
export type SuggestAdditionalTaskRolesInput = z.infer<typeof SuggestAdditionalTaskRolesInputSchema>;

const SuggestAdditionalTaskRolesOutputSchema = z.array(z.object({
  staffName: z.string().describe('Name of the staff member.'),
  suitabilityScore: z.number().describe('A score indicating the suitability of the staff member for the task (0-1).'),
  rationale: z.string().describe('Explanation of why the staff member is suitable for the task.'),
})).describe('Array of suggested staff members with suitability scores and rationales.');
export type SuggestAdditionalTaskRolesOutput = z.infer<typeof SuggestAdditionalTaskRolesOutputSchema>;

export async function suggestAdditionalTaskRoles(input: SuggestAdditionalTaskRolesInput): Promise<SuggestAdditionalTaskRolesOutput> {
  return suggestAdditionalTaskRolesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAdditionalTaskRolesPrompt',
  input: {schema: SuggestAdditionalTaskRolesInputSchema},
  output: {schema: SuggestAdditionalTaskRolesOutputSchema},
  prompt: `You are an expert in staff allocation, tasked with suggesting the best staff member for a given task.

Given the following task description:

{{taskDescription}}

And the following staff availability, workload, and skills:

{{#each staffAvailability}}
Staff Name: {{staffName}}
Current Workload: {{currentWorkload}}
Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

Analyze each staff member's suitability for the task based on their workload and skills.
Provide a suitability score (0-1) and a brief rationale for each staff member.
Return the result as a JSON array.
`,
});

const suggestAdditionalTaskRolesFlow = ai.defineFlow(
  {
    name: 'suggestAdditionalTaskRolesFlow',
    inputSchema: SuggestAdditionalTaskRolesInputSchema,
    outputSchema: SuggestAdditionalTaskRolesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
