/**
 * Extract Supabase project reference ID from the URL
 * Example: https://hgqyhqoieppwidrpkkvn.supabase.co -> hgqyhqoieppwidrpkkvn
 */
export function getSupabaseProjectRef(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL is not defined');
  }
  
  // Extract project ref from URL (format: https://<project-ref>.supabase.co)
  const match = url.match(/https?:\/\/([^.]+)\.supabase\.co/);
  if (match && match[1]) {
    return match[1];
  }

  // Local / self-hosted Supabase (e.g. http://127.0.0.1:57321). supabase-js builds
  // its storage key from the first hostname label, so mirror that here instead of
  // throwing - otherwise session restore breaks outside of *.supabase.co.
  try {
    const host = new URL(url).hostname;
    const label = host.split('.')[0];
    if (label) {
      return label;
    }
  } catch {
    // fall through to the error below
  }

  throw new Error('Invalid Supabase URL format');
}

/**
 * Get the Supabase auth cookie name for the current project
 * Format: sb-<project-ref>-auth-token
 */
export function getSupabaseAuthCookieName(): string {
  const projectRef = getSupabaseProjectRef();
  return `sb-${projectRef}-auth-token`;
}
