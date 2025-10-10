import SSOCallbackContent from "./sso-callback-content";

export const dynamic = 'force-dynamic';

interface SearchParams {
  [key: string]: string | string[] | undefined;
}

export default async function SSOCallbackPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const resolvedSearchParams = await searchParams;
  const fallbackRedirectUrl = resolvedSearchParams["sign_in_fallback_redirect_url"] as string || "/";
  
  return <SSOCallbackContent fallbackRedirectUrl={fallbackRedirectUrl} />;
}