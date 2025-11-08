import { createBucketClient } from '@cosmicjs/sdk';

export const cosmic = createBucketClient({
  bucketSlug: import.meta.env.COSMIC_BUCKET_SLUG as string,
  readKey: import.meta.env.COSMIC_READ_KEY as string,
});

// Error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all protected domains
export async function getProtectedDomains() {
  try {
    const response = await cosmic.objects
      .find({ type: 'protected-domains' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch protected domains');
  }
}

// Fetch all security logs
export async function getSecurityLogs(limit?: number) {
  try {
    const query = cosmic.objects
      .find({ type: 'security-logs' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at'])
      .depth(1);
    
    if (limit) {
      query.limit(limit);
    }
    
    const response = await query;
    
    // Manual sorting by created_at (newest first)
    return response.objects.sort((a, b) => {
      const dateA = new Date(a.created_at || '').getTime();
      const dateB = new Date(b.created_at || '').getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch security logs');
  }
}

// Fetch all attack patterns
export async function getAttackPatterns() {
  try {
    const response = await cosmic.objects
      .find({ type: 'attack-patterns' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch attack patterns');
  }
}

// Fetch single attack pattern by slug
export async function getAttackPattern(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'attack-patterns', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch attack pattern');
  }
}

// Fetch single protected domain by slug
export async function getProtectedDomain(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'protected-domains', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch protected domain');
  }
}