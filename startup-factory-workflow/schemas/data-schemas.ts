/**
 * STARTUP FACTORY - DATA SCHEMAS
 *
 * TypeScript interfaces for all data structures used in the workflow.
 * These schemas ensure type safety and consistent data flow between agents.
 */

// ============================================================================
// WORKFLOW STATE
// ============================================================================

export interface WorkflowState {
  workflow_id: string;
  timestamp: string;
  state: WorkflowStateEnum;
  retry_counts: RetryCounters;
  max_retries: number;

  // Input data
  input?: RawInput;
  normalized_input?: NormalizedInput;
  scraped_content?: ScrapedContent;

  // Agent outputs
  target_analysis?: TargetAnalysis;
  architecture?: SystemArchitecture;
  ui_ux_design?: UIUXDesign;
  branding?: Branding;
  backend_code?: BackendCode;
  frontend_code?: FrontendCode;
  integration_report?: IntegrationReport;
  qa_report?: QAReport;
  final_review?: FinalReview;

  // Repository info
  repo_name?: string;
  repo_url?: string;

  // Failure tracking
  failure_reason?: string;
  workflow_completed_at?: string;
}

export enum WorkflowStateEnum {
  INPUT_COLLECTED = 'INPUT_COLLECTED',
  INPUT_NORMALIZED = 'INPUT_NORMALIZED',
  TARGET_ANALYZED = 'TARGET_ANALYZED',
  ARCHITECTURE_DEFINED = 'ARCHITECTURE_DEFINED',
  UI_UX_DESIGNED = 'UI_UX_DESIGNED',
  BRANDING_DEFINED = 'BRANDING_DEFINED',
  BACKEND_IMPLEMENTED = 'BACKEND_IMPLEMENTED',
  FRONTEND_IMPLEMENTED = 'FRONTEND_IMPLEMENTED',
  INTEGRATED = 'INTEGRATED',
  TESTED = 'TESTED',
  READY_TO_DEPLOY = 'READY_TO_DEPLOY',
  NEEDS_HUMAN_REVIEW = 'NEEDS_HUMAN_REVIEW',
  FAILED = 'FAILED'
}

export interface RetryCounters {
  agent_0: number;
  agent_1: number;
  agent_2: number;
  agent_3: number;
  agent_4: number;
  agent_5: number;
  agent_6: number;
  agent_7: number;
  agent_8: number;
  agent_9: number;
}

// ============================================================================
// INPUT SCHEMAS
// ============================================================================

export interface RawInput {
  target_url: string;
  business_model_summary: string;
}

export interface ScrapedContent {
  url: string;
  markdown: string;
  html: string;
  screenshot?: string;
  metadata: {
    title?: string;
    description?: string;
    ogImage?: string;
    favicon?: string;
  };
}

// ============================================================================
// AGENT 0: INPUT NORMALIZER
// ============================================================================

export interface NormalizedInput {
  target_url: string;
  business_model_summary: string;
  target_user_segment: string;
  core_value_proposition: string;
  key_differentiators: string[];
  industry: string;
  product_category: string;
  primary_use_cases: string[];
}

export interface Agent0Output {
  status: 'ok' | 'needs_revision';
  normalized_input: NormalizedInput;
  confidence_score: number;
  issues: string[];
}

// ============================================================================
// AGENT 1: REVERSE ENGINEERING
// ============================================================================

export interface TargetAnalysis {
  pages: PageAnalysis[];
  main_features: Feature[];
  user_flows: UserFlow[];
  data_models: DataModel[];
  business_logic: BusinessLogic;
  pricing_model: PricingModel;
  integrations_needed: Integration[];
  technical_requirements: string[];
  functional_requirements: string[];
}

export interface PageAnalysis {
  type: string;
  purpose: string;
  key_sections: string[];
  cta_actions: string[];
}

export interface Feature {
  name: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  user_value: string;
}

export interface UserFlow {
  flow_name: string;
  steps: string[];
  entry_points: string[];
  success_criteria: string;
}

export interface DataModel {
  entity: string;
  attributes: string[];
  relationships: string[];
}

export interface BusinessLogic {
  rules: string[];
  calculations: string[];
  constraints: string[];
}

export interface PricingModel {
  type: 'subscription' | 'usage' | 'freemium' | 'enterprise';
  tiers: PricingTier[];
  billing_cycle: string;
}

export interface PricingTier {
  name: string;
  price: number;
  currency: string;
  features: string[];
  limits: Record<string, any>;
}

export interface Integration {
  service: string;
  purpose: string;
  required: boolean;
}

export interface Agent1Output {
  status: 'ok' | 'needs_revision';
  analysis: TargetAnalysis;
  issues: string[];
}

// ============================================================================
// AGENT 2: SYSTEM ARCHITECT
// ============================================================================

export interface SystemArchitecture {
  tech_stack: TechStack;
  system_overview: string;
  backend_modules: BackendModule[];
  api_endpoints: APIEndpoint[];
  database_schema: DatabaseSchema;
  authentication_flow: AuthenticationFlow;
  external_services: ExternalService[];
  environment_variables: EnvVariable[];
  folder_structure: FolderStructure;
}

export interface TechStack {
  frontend: string;
  backend: string;
  database: string;
  auth: string;
  payment: string;
  email: string;
}

export interface BackendModule {
  name: string;
  purpose: string;
  files: string[];
}

export interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  purpose: string;
  request_body?: Record<string, any>;
  response: Record<string, any>;
  auth_required: boolean;
}

export interface DatabaseSchema {
  tables: DatabaseTable[];
}

export interface DatabaseTable {
  name: string;
  columns: DatabaseColumn[];
  indexes: string[];
  relationships: string[];
}

export interface DatabaseColumn {
  name: string;
  type: string;
  primary?: boolean;
  unique?: boolean;
  nullable?: boolean;
  default?: any;
}

export interface AuthenticationFlow {
  signup: string[];
  login: string[];
  session_management: string;
  password_reset: string[];
}

export interface ExternalService {
  service: string;
  purpose: string;
  endpoints_used: string[];
}

export interface EnvVariable {
  name: string;
  description: string;
  required: boolean;
  default?: string;
}

export interface FolderStructure {
  frontend: Record<string, any>;
  backend: Record<string, any>;
}

export interface Agent2Output {
  status: 'ok' | 'needs_revision';
  architecture: SystemArchitecture;
  validation: {
    functional_requirements_coverage: RequirementCoverage[];
    all_requirements_covered: boolean;
  };
  issues: string[];
}

export interface RequirementCoverage {
  requirement: string;
  covered: boolean;
  implementation: string;
}

// ============================================================================
// AGENT 3: UI/UX DESIGNER
// ============================================================================

export interface UIUXDesign {
  routes: Route[];
  components: Component[];
  navigation: Navigation;
  user_flows_ui: UserFlowUI[];
  forms: Form[];
  data_display: DataDisplay[];
  responsive_strategy: ResponsiveStrategy;
  ux_principles: string[];
}

export interface Route {
  path: string;
  page_type: string;
  layout: string;
  sections: PageSection[];
  auth_required: boolean;
}

export interface PageSection {
  name: string;
  components: string[];
  purpose: string;
}

export interface Component {
  name: string;
  type: 'presentational' | 'container' | 'layout';
  props: ComponentProp[];
  description: string;
  variants: string[];
}

export interface ComponentProp {
  name: string;
  type: string;
  required: boolean;
  default?: any;
}

export interface Navigation {
  header: {
    logo_position: 'left' | 'center' | 'right';
    menu_items: MenuItem[];
    cta_button: CTAButton;
  };
  footer: Record<string, any>;
}

export interface MenuItem {
  label: string;
  href: string;
  auth_required?: boolean;
}

export interface CTAButton {
  text: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface UserFlowUI {
  flow_name: string;
  steps: UIStep[];
}

export interface UIStep {
  step: number;
  page: string;
  ui_elements: string[];
  user_action: string;
  validation: string[];
  success_state: string;
  error_states: string[];
}

export interface Form {
  form_name: string;
  fields: FormField[];
  submit_action: string;
  loading_state: string;
}

export interface FormField {
  name: string;
  type: string;
  validation: string;
  placeholder: string;
  error_messages: Record<string, string>;
}

export interface DataDisplay {
  type: 'table' | 'card' | 'list' | 'chart';
  name: string;
  columns?: string[];
  actions?: string[];
  pagination?: boolean;
  search?: boolean;
  filters?: string[];
}

export interface ResponsiveStrategy {
  mobile: string;
  tablet: string;
  desktop: string;
}

export interface Agent3Output {
  status: 'ok' | 'needs_revision';
  design: UIUXDesign;
  validation: {
    all_flows_covered: boolean;
    missing_flows: string[];
  };
  issues: string[];
}

// ============================================================================
// AGENT 4: BRANDING
// ============================================================================

export interface Branding {
  brand_name_options: string[];
  selected_brand_name: string;
  tagline: string;
  color_palette: ColorPalette;
  typography: Typography;
  tone_of_voice: ToneOfVoice;
  key_messaging: KeyMessaging;
  copy_snippets: CopySnippets;
  logo_direction: LogoDirection;
}

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  neutral_dark: string;
  neutral_light: string;
}

export interface Typography {
  heading_font: string;
  body_font: string;
  font_pairing_rationale: string;
}

export interface ToneOfVoice {
  description: string;
  adjectives: string[];
  example_sentences: string[];
}

export interface KeyMessaging {
  value_proposition_primary: string;
  value_propositions_secondary: string[];
  differentiators: string[];
}

export interface CopySnippets {
  homepage_hero_headline: string;
  homepage_hero_subheadline: string;
  cta_primary: string;
  cta_secondary: string;
  feature_descriptions: Record<string, string>;
  pricing_page_intro: string;
  footer_tagline: string;
}

export interface LogoDirection {
  concept: string;
  style: 'modern' | 'classic' | 'minimal' | 'bold';
  elements: string[];
  description: string;
}

export interface Agent4Output {
  status: 'ok' | 'needs_revision';
  branding: Branding;
  validation: {
    is_distinct_from_original: boolean;
    serves_same_market: boolean;
    plagiarism_check: 'passed' | 'failed';
  };
  issues: string[];
}

// ============================================================================
// AGENT 5: BACKEND IMPLEMENTATION
// ============================================================================

export interface BackendCode {
  folder_structure: Record<string, any>;
  files: CodeFile[];
  implementation_notes: string[];
  startup_commands: string[];
}

export interface CodeFile {
  path: string;
  content: string;
  description: string;
}

export interface Agent5Output {
  status: 'ok' | 'needs_revision';
  backend: BackendCode;
  validation: {
    all_endpoints_implemented: boolean;
    missing_endpoints: string[];
    security_check: 'passed' | 'failed';
  };
  issues: string[];
}

// ============================================================================
// AGENT 6: FRONTEND IMPLEMENTATION
// ============================================================================

export interface FrontendCode {
  folder_structure: Record<string, any>;
  files: CodeFile[];
  branding_application: {
    colors_applied: boolean;
    copy_integrated: boolean;
    brand_name_used: boolean;
  };
  implementation_notes: string[];
  startup_commands: string[];
}

export interface Agent6Output {
  status: 'ok' | 'needs_revision';
  frontend: FrontendCode;
  validation: {
    all_pages_implemented: boolean;
    all_components_implemented: boolean;
    api_integration_complete: boolean;
    missing_items: string[];
  };
  issues: string[];
}

// ============================================================================
// AGENT 7: INTEGRATION VALIDATOR
// ============================================================================

export interface IntegrationReport {
  api_contract_valid: boolean;
  data_flow_valid: boolean;
  configuration_valid: boolean;
  type_safety_valid: boolean;
  endpoint_coverage: EndpointCoverage;
  user_flows_validated: FlowValidation[];
  environment_variables: EnvironmentVariables;
}

export interface EndpointCoverage {
  total_frontend_calls: number;
  matched_backend_endpoints: number;
  unmatched: string[];
}

export interface FlowValidation {
  flow: string;
  valid: boolean;
  notes: string;
}

export interface EnvironmentVariables {
  frontend_needs: string[];
  backend_needs: string[];
  conflicts: string[];
}

export interface Agent7Output {
  status: 'ok' | 'needs_revision';
  integration: IntegrationReport;
  issues: string[];
}

// ============================================================================
// AGENT 8: QA & TEST ENGINEER
// ============================================================================

export interface QAReport {
  static_analysis: StaticAnalysis;
  build_validation: BuildValidation;
  runtime_checks: RuntimeChecks;
  test_plan: TestCase[];
  security_checks: SecurityChecks;
  test_commands: TestCommands;
  manual_testing_required: string[];
}

export interface StaticAnalysis {
  passed: boolean;
  errors: string[];
  warnings: string[];
}

export interface BuildValidation {
  frontend_buildable: boolean;
  backend_buildable: boolean;
  dependency_issues: string[];
}

export interface RuntimeChecks {
  database_schema_valid: boolean;
  api_endpoints_defined: boolean;
  routes_configured: boolean;
}

export interface TestCase {
  test_name: string;
  steps: string[];
  expected_result: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
}

export interface SecurityChecks {
  no_hardcoded_secrets: boolean;
  input_validation_present: boolean;
  auth_on_protected_routes: boolean;
  vulnerabilities: string[];
}

export interface TestCommands {
  frontend: string[];
  backend: string[];
}

export interface Agent8Output {
  status: 'ok' | 'needs_revision';
  qa_report: QAReport;
  ready_for_deployment: boolean;
  blockers: string[];
  issues: string[];
}

// ============================================================================
// AGENT 9: FINAL REVIEWER
// ============================================================================

export interface FinalReview {
  decision: 'READY_TO_DEPLOY' | 'NEEDS_HUMAN_REVIEW' | 'NEEDS_REVISION';
  completeness: Completeness;
  quality: Quality;
  comparability: Comparability;
  risks: Risk[];
  human_review_needed: string[];
  deployment_checklist: string[];
  summary: string;
  repo_url: string;
}

export interface Completeness {
  score: number;
  functional_requirements_met: number;
  functional_requirements_total: number;
  missing_features: string[];
}

export interface Quality {
  score: number;
  code_quality: 'excellent' | 'good' | 'acceptable' | 'poor';
  security: 'excellent' | 'good' | 'acceptable' | 'poor';
  performance: 'excellent' | 'good' | 'acceptable' | 'poor';
}

export interface Comparability {
  functionally_comparable: boolean;
  serves_same_market: boolean;
  delivers_similar_value: boolean;
  branding_distinct: boolean;
}

export interface Risk {
  risk: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  mitigation: string;
}

export interface Agent9Output {
  status: 'ok' | 'needs_revision';
  final_review: FinalReview;
  issues: string[];
}
