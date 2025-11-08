// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Protected Domain types
export interface ProtectedDomain extends CosmicObject {
  type: 'protected-domains';
  metadata: {
    domain_url: string;
    activation_status: {
      key: 'active' | 'inactive' | 'pending';
      value: 'Active' | 'Inactive' | 'Pending Activation';
    };
    owner_email: string;
    protection_level: {
      key: 'standard' | 'enhanced' | 'maximum';
      value: 'Standard' | 'Enhanced' | 'Maximum';
    };
    rate_limit?: number;
    whitelist_ips?: string[];
    custom_rules?: Record<string, any>;
    last_attack_blocked?: string | null;
    total_attacks_blocked?: number;
  };
}

// Security Log types
export interface SecurityLog extends CosmicObject {
  type: 'security-logs';
  metadata: {
    attack_type: string;
    source_ip: string;
    target_url: string;
    payload_snippet?: string;
    action_taken: {
      key: 'blocked' | 'logged' | 'allowed';
      value: 'Blocked' | 'Logged Only' | 'Allowed (Whitelist)';
    };
    detected_by: 'Client Extension' | 'Server WAF' | 'Both Layers';
    protected_domain?: string;
    user_agent?: string;
    severity: {
      key: 'critical' | 'high' | 'medium' | 'low';
      value: 'Critical' | 'High' | 'Medium' | 'Low';
    };
  };
}

// Attack Pattern types
export interface AttackPattern extends CosmicObject {
  type: 'attack-patterns';
  metadata: {
    pattern_name: string;
    attack_category: {
      key: 'injection' | 'xss' | 'csrf' | 'file' | 'auth' | 'ssrf' | 'dos' | 'disclosure' | 'logic';
      value: string;
    };
    detection_pattern: string;
    severity_level: {
      key: 'critical' | 'high' | 'medium' | 'low';
      value: 'Critical' | 'High' | 'Medium' | 'Low';
    };
    mitigation_strategy?: string;
    detection_layer?: string[];
    enabled?: boolean;
    example_payloads?: string[];
  };
}

// API Response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

// Type guards
export function isProtectedDomain(obj: CosmicObject): obj is ProtectedDomain {
  return obj.type === 'protected-domains';
}

export function isSecurityLog(obj: CosmicObject): obj is SecurityLog {
  return obj.type === 'security-logs';
}

export function isAttackPattern(obj: CosmicObject): obj is AttackPattern {
  return obj.type === 'attack-patterns';
}