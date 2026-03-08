# Functional Requirements

## Task Creation & Input

- FR1: Users can input task descriptive text through a primary input field.
- FR2: The system can extract implied temporal data (dates and times) written naturally within the task text.
- FR3: Users can submit a new task and see it immediately reflected in the list without explicit save loading states.

## Task State Management

- FR4: Users can explicitly trigger a "complete" status on an active task.
- FR5: Users can reverse the "complete" status, returning a task to active state.
- FR6: Users can explicitly trigger a "delete" action to permanently remove a task.
- FR7: Users can undo a "delete" action within a temporary time window immediately following the deletion.
- FR8: The system can persistently store the user's task states locally between browser sessions without requiring account creation.

## List Interaction & Filtering

- FR9: Users can filter the visible list to display only tasks in the active state.
- FR10: Users can filter the visible list to display only tasks in the completed state.
- FR11: Users can clear all filters to display all tasks (active and completed) simultaneously.
- FR12: The system can present a distinct communicative view (an "empty state") when the active task list contains zero items.

## Application Preferences & Accessibility

- FR13: Users can explicitly toggle between distinct light and dark visual themes.
- FR14: The system can automatically adjust or disable complex animations based on the user's operating system "reduced motion" preferences.
- FR15: Users can fully navigate and interact with all task state changes using standard keyboard focus and input controls.
