function rendersAdvancedWorkflowTaskOptionCreateMap(): Map<any, any> {
  const rendersAdvancedWorkflowTaskOptionMap = new Map();

  rendersAdvancedWorkflowTaskOptionMap.set('selectrevieweraction', new Map());
  rendersAdvancedWorkflowTaskOptionMap.get('selectrevieweraction').set('*', () => import('../app/workflowitems-edit-page/advanced-workflow-action/advanced-workflow-action-select-reviewer/advanced-workflow-action-select-reviewer.component').then(c => c.AdvancedWorkflowActionSelectReviewerComponent));
  rendersAdvancedWorkflowTaskOptionMap.set('scorereviewaction', new Map());
  rendersAdvancedWorkflowTaskOptionMap.get('scorereviewaction').set('*', () => import('../app/workflowitems-edit-page/advanced-workflow-action/advanced-workflow-action-rating/advanced-workflow-action-rating.component').then(c => c.AdvancedWorkflowActionRatingComponent));

  return rendersAdvancedWorkflowTaskOptionMap;
}

export const RENDERS_ADVANCED_WORKFLOW_TASK_OPTION_MAP = rendersAdvancedWorkflowTaskOptionCreateMap();
