export const moduleRule = "public.can_use_organisation_module(organisation_id, 'business_brain')";
export const managerRule = 'public.can_manage_organisation(organisation_id)';
export const oldBrainTablePattern = /\bpublic\.(?:brain_\w+|domain_brains|knowledge_bases|kb_\w+|chatbots?\w*|hive_mind_\w+|workspace_\w+)\b/g;
