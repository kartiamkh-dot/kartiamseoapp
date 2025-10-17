
export interface Competitor {
  id: number;
  url: string;
}

export interface KeywordPlacement {
  keyword: string;
  strategy: string;
}

export interface ContentIdea {
  title: string;
  outline: string;
}

export interface GuestPostOpportunity {
    website: string;
    topic: string;
}

export interface BacklinkOpportunity {
  website: string;

  reason: string;
}

export interface MediaPlacement {
  type: string;
  location: string;
}

export interface AnalysisResult {
  keywordAnalysis: {
    description: string;
    placements: KeywordPlacement[];
  };
  contentStrategy: {
    description: string;
    ideas: ContentIdea[];
    guestPosts: GuestPostOpportunity[];
  };
  backlinkOpportunities: {
    description: string;
    opportunities: BacklinkOpportunity[];
  };
  mediaPlacement: {
    description: string;
    placements: MediaPlacement[];
  };
}

// FIX: Moved global declaration for window.aistudio here and defined an AIStudio interface to resolve type conflicts.
interface AIStudio {
  hasSelectedApiKey: () => Promise<boolean>;
  openSelectKey: () => Promise<void>;
}

declare global {
  interface Window {
    aistudio: AIStudio;
  }
}
