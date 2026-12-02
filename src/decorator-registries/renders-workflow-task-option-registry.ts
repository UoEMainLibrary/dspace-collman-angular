function rendersWorkflowTaskOptionCreateMap(): Map<any, any> {
  const rendersWorkflowTaskOptionMap = new Map();

  rendersWorkflowTaskOptionMap.set('submit_select_reviewer', new Map());
  rendersWorkflowTaskOptionMap.get('submit_select_reviewer').set('*', () => import('../app/shared/mydspace-actions/claimed-task/select-reviewer/advanced-claimed-task-action-select-reviewer.component').then(c => c.AdvancedClaimedTaskActionSelectReviewerComponent));
  rendersWorkflowTaskOptionMap.set('return_to_pool', new Map());
  rendersWorkflowTaskOptionMap.get('return_to_pool').set('*', () => import('../app/shared/mydspace-actions/claimed-task/return-to-pool/claimed-task-actions-return-to-pool.component').then(c => c.ClaimedTaskActionsReturnToPoolComponent));
  rendersWorkflowTaskOptionMap.set('submit_reject', new Map());
  rendersWorkflowTaskOptionMap.get('submit_reject').set('*', () => import('../app/shared/mydspace-actions/claimed-task/reject/claimed-task-actions-reject.component').then(c => c.ClaimedTaskActionsRejectComponent));
  rendersWorkflowTaskOptionMap.set('submit_score', new Map());
  rendersWorkflowTaskOptionMap.get('submit_score').set('*', () => import('../app/shared/mydspace-actions/claimed-task/rating/advanced-claimed-task-action-rating.component').then(c => c.AdvancedClaimedTaskActionRatingComponent));
  rendersWorkflowTaskOptionMap.set('submit_edit_metadata', new Map());
  rendersWorkflowTaskOptionMap.get('submit_edit_metadata').set('*', () => import('../app/shared/mydspace-actions/claimed-task/edit-metadata/claimed-task-actions-edit-metadata.component').then(c => c.ClaimedTaskActionsEditMetadataComponent));
  rendersWorkflowTaskOptionMap.set('submit_decline_task', new Map());
  rendersWorkflowTaskOptionMap.get('submit_decline_task').set('*', () => import('../app/shared/mydspace-actions/claimed-task/decline-task/claimed-task-actions-decline-task.component').then(c => c.ClaimedTaskActionsDeclineTaskComponent));
  rendersWorkflowTaskOptionMap.set('submit_approve', new Map());
  rendersWorkflowTaskOptionMap.get('submit_approve').set('*', () => import('../app/shared/mydspace-actions/claimed-task/approve/claimed-task-actions-approve.component').then(c => c.ClaimedTaskActionsApproveComponent));

  return rendersWorkflowTaskOptionMap;
}

export const RENDERS_WORKFLOW_TASK_OPTION_MAP = rendersWorkflowTaskOptionCreateMap();
