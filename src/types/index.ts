/**
 * NationForge - Core Types
 * 国家運営システムの基本的な型定義
 */

// ===== 政治体制 =====
export enum GovernmentType {
  DEMOCRACY = 'democracy',
  MONARCHY = 'monarchy',
  TECHNOCRACY = 'technocracy',
  MERITOCRACY = 'meritocracy',
  HYBRID = 'hybrid'
}

export enum DemocracyType {
  DIRECT = 'direct',
  REPRESENTATIVE = 'representative',
  LIQUID = 'liquid'
}

// ===== 投票システム =====
export enum VotingMethod {
  SIMPLE_MAJORITY = 'simple_majority',
  RANKED_CHOICE = 'ranked_choice',
  QUADRATIC = 'quadratic',
  CONSENSUS = 'consensus'
}

export interface Vote {
  id: string;
  citizenId: string;
  proposalId: string;
  choice: any;
  weight: number;
  timestamp: Date;
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  type: ProposalType;
  status: ProposalStatus;
  createdBy: string;
  createdAt: Date;
  votingDeadline: Date;
  votes: Vote[];
  result?: ProposalResult;
}

export enum ProposalType {
  CONSTITUTIONAL = 'constitutional',
  LAW = 'law',
  POLICY = 'policy',
  BUDGET = 'budget',
  TREATY = 'treaty'
}

export enum ProposalStatus {
  DRAFT = 'draft',
  VOTING = 'voting',
  PASSED = 'passed',
  REJECTED = 'rejected',
  IMPLEMENTED = 'implemented'
}

export interface ProposalResult {
  passed: boolean;
  votesFor: number;
  votesAgainst: number;
  abstentions: number;
  turnout: number;
}

// ===== 市民 =====
export interface Citizen {
  id: string;
  name: string;
  age: number;
  occupation: Occupation;
  income: number;
  wealth: number;
  happiness: number;
  politicalLeaning: PoliticalLeaning;
  votingHistory: string[];
  traits: CitizenTrait[];
}

export enum Occupation {
  FARMER = 'farmer',
  WORKER = 'worker',
  PROFESSIONAL = 'professional',
  ENTREPRENEUR = 'entrepreneur',
  ARTIST = 'artist',
  SCIENTIST = 'scientist',
  POLITICIAN = 'politician',
  STUDENT = 'student',
  RETIRED = 'retired',
  UNEMPLOYED = 'unemployed'
}

export enum PoliticalLeaning {
  FAR_LEFT = 'far_left',
  LEFT = 'left',
  CENTER_LEFT = 'center_left',
  CENTER = 'center',
  CENTER_RIGHT = 'center_right',
  RIGHT = 'right',
  FAR_RIGHT = 'far_right'
}

export enum CitizenTrait {
  ACTIVIST = 'activist',
  PRAGMATIC = 'pragmatic',
  IDEALIST = 'idealist',
  CYNICAL = 'cynical',
  PATRIOTIC = 'patriotic',
  REBELLIOUS = 'rebellious'
}

// ===== 経済 =====
export interface Economy {
  gdp: number;
  gdpPerCapita: number;
  gdpGrowthRate: number;
  inflation: number;
  unemployment: number;
  giniCoefficient: number;
  nationalDebt: number;
  budget: Budget;
  taxRevenue: number;
  tradeBalance: number;
}

export interface Budget {
  total: number;
  allocations: {
    education: number;
    healthcare: number;
    defense: number;
    infrastructure: number;
    welfare: number;
    research: number;
    environment: number;
    culture: number;
    other: number;
  };
}

export interface TaxPolicy {
  incomeTax: {
    brackets: TaxBracket[];
  };
  corporateTax: number;
  salesTax: number;
  propertyTax: number;
  capitalGainsTax: number;
}

export interface TaxBracket {
  min: number;
  max: number;
  rate: number;
}

// ===== 国家 =====
export interface Nation {
  id: string;
  name: string;
  flag?: string;
  motto?: string;
  founded: Date;
  government: Government;
  population: number;
  citizens: Citizen[];
  territory: Territory;
  economy: Economy;
  policies: Policy[];
  constitution: Constitution;
  relations: DiplomaticRelation[];
  stats: NationStats;
}

export interface Government {
  type: GovernmentType;
  leader?: Citizen;
  cabinet?: Citizen[];
  legislature?: Citizen[];
  votingMethod: VotingMethod;
}

export interface Territory {
  area: number; // km²
  capital: string;
  regions: Region[];
  naturalResources: Resource[];
}

export interface Region {
  name: string;
  population: number;
  area: number;
  development: number;
}

export interface Resource {
  type: ResourceType;
  quantity: number;
  value: number;
}

export enum ResourceType {
  OIL = 'oil',
  COAL = 'coal',
  MINERALS = 'minerals',
  TIMBER = 'timber',
  WATER = 'water',
  AGRICULTURAL = 'agricultural'
}

export interface Policy {
  id: string;
  name: string;
  category: PolicyCategory;
  description: string;
  effects: PolicyEffect[];
  cost: number;
  implementedAt?: Date;
}

export enum PolicyCategory {
  ECONOMIC = 'economic',
  SOCIAL = 'social',
  EDUCATION = 'education',
  HEALTHCARE = 'healthcare',
  ENVIRONMENT = 'environment',
  DEFENSE = 'defense',
  INFRASTRUCTURE = 'infrastructure'
}

export interface PolicyEffect {
  target: string;
  modifier: number;
  type: 'absolute' | 'percentage';
}

export interface Constitution {
  preamble: string;
  articles: Article[];
  amendments: Amendment[];
  version: number;
  lastModified: Date;
}

export interface Article {
  number: number;
  title: string;
  content: string;
}

export interface Amendment {
  id: string;
  content: string;
  proposedAt: Date;
  adoptedAt?: Date;
  proposedBy: string;
}

// ===== 外交 =====
export interface DiplomaticRelation {
  nationId: string;
  status: DiplomaticStatus;
  treatyIds: string[];
  tradeAgreements: TradeAgreement[];
  opinion: number; // -100 to 100
}

export enum DiplomaticStatus {
  WAR = 'war',
  HOSTILE = 'hostile',
  NEUTRAL = 'neutral',
  FRIENDLY = 'friendly',
  ALLIED = 'allied'
}

export interface TradeAgreement {
  id: string;
  type: 'export' | 'import';
  goods: string;
  quantity: number;
  price: number;
  duration: number;
}

export interface Treaty {
  id: string;
  name: string;
  type: TreatyType;
  signatories: string[];
  terms: string;
  signedAt: Date;
  expiresAt?: Date;
}

export enum TreatyType {
  PEACE = 'peace',
  TRADE = 'trade',
  MILITARY_ALLIANCE = 'military_alliance',
  NON_AGGRESSION = 'non_aggression',
  CULTURAL = 'cultural'
}

// ===== 統計・実績 =====
export interface NationStats {
  happiness: number;
  stability: number;
  corruption: number;
  freedomIndex: number;
  environmentalQuality: number;
  educationLevel: number;
  healthcareQuality: number;
  crimeRate: number;
  militaryStrength: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  condition: AchievementCondition;
}

export interface AchievementCondition {
  type: string;
  target: string;
  value: number;
  operator: 'gt' | 'lt' | 'eq' | 'gte' | 'lte';
}

// ===== イベント =====
export interface Event {
  id: string;
  type: EventType;
  title: string;
  description: string;
  timestamp: Date;
  effects: EventEffect[];
  choices?: EventChoice[];
}

export enum EventType {
  NATURAL_DISASTER = 'natural_disaster',
  ECONOMIC_CRISIS = 'economic_crisis',
  POLITICAL_SCANDAL = 'political_scandal',
  TECHNOLOGICAL_BREAKTHROUGH = 'technological_breakthrough',
  SOCIAL_MOVEMENT = 'social_movement',
  INTERNATIONAL_INCIDENT = 'international_incident'
}

export interface EventEffect {
  target: string;
  change: number;
  duration?: number;
}

export interface EventChoice {
  id: string;
  text: string;
  effects: EventEffect[];
  requirements?: string[];
}

// ===== シミュレーション =====
export interface SimulationConfig {
  startDate: Date;
  speed: number; // days per tick
  autoEvents: boolean;
  citizenAI: boolean;
  economicComplexity: 'simple' | 'medium' | 'complex';
}

export interface SimulationState {
  currentDate: Date;
  tick: number;
  paused: boolean;
}
