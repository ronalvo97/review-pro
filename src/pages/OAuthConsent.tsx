import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

type OAuthApi = {
  getAuthorizationDetails: (id: string) => Promise<{ data: any; error: any }>;
  approveAuthorization: (id: string) => Promise<{ data: any; error: any }>;
  denyAuthorization: (id: string) => Promise<{ data: any; error: any }>;
};

const oauth = (supabase.auth as unknown as { oauth: OAuthApi }).oauth;

export default function OAuthConsent() {
  const [params] = useSearchParams();
  const authorizationId = params.get("authorization_id") ?? "";
  const [details, setDetails] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!authorizationId) {
        setError("Missing authorization_id");
        return;
      }
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        const next = window.location.pathname + window.location.search;
        window.location.href = "/internal-access?next=" + encodeURIComponent(next);
        return;
      }
      const { data, error: err } = await oauth.getAuthorizationDetails(authorizationId);
      if (!active) return;
      if (err) {
        setError(err.message);
        return;
      }
      const immediate = data?.redirect_url ?? data?.redirect_to;
      if (immediate && !data?.client) {
        window.location.href = immediate;
        return;
      }
      setDetails(data);
    })();
    return () => {
      active = false;
    };
  }, [authorizationId]);

  async function decide(approve: boolean) {
    setBusy(true);
    const { data, error: err } = approve
      ? await oauth.approveAuthorization(authorizationId)
      : await oauth.denyAuthorization(authorizationId);
    if (err) {
      setBusy(false);
      setError(err.message);
      return;
    }
    const target = data?.redirect_url ?? data?.redirect_to;
    if (!target) {
      setBusy(false);
      setError("No redirect returned by the authorization server.");
      return;
    }
    window.location.href = target;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-regulus-surface px-5 pt-24">
      <div className="w-full max-w-md border border-regulus-gold/20 bg-[rgba(8,8,8,0.9)] p-7">
        <p className="font-share-tech text-[0.6rem] uppercase tracking-[0.2em] text-regulus-copper-trace">
          KUNSTRIKE VOID :: AUTHORIZATION
        </p>

        {error && (
          <p className="mt-5 font-share-tech text-sm text-red-400">
            Could not load this authorization request: {error}
          </p>
        )}

        {!error && !details && (
          <p className="mt-5 font-share-tech text-sm text-regulus-text-dim">Loading...</p>
        )}

        {!error && details && (
          <>
            <h1 className="mt-4 font-orbitron text-lg font-bold tracking-[0.1em] gold-gradient-text">
              Connect {details.client?.name ?? "an app"}
            </h1>
            <p className="mt-3 font-share-tech text-sm leading-relaxed text-regulus-silver">
              This lets {details.client?.name ?? "the client"} call this app's tools as you.
            </p>
            {details.client?.redirect_uri && (
              <p className="mt-2 break-all font-share-tech text-[0.65rem] text-regulus-text-dim">
                Redirect: {details.client.redirect_uri}
              </p>
            )}
            <p className="mt-3 font-share-tech text-[0.65rem] text-regulus-text-dim">
              Access still respects this app's owner allow list.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                disabled={busy}
                onClick={() => decide(true)}
                className="flex-1 border border-regulus-gold/50 bg-regulus-gold/10 px-4 py-2.5 font-share-tech text-xs uppercase tracking-[0.15em] text-regulus-gold transition-colors hover:bg-regulus-gold/20 disabled:opacity-50"
              >
                Approve
              </button>
              <button
                disabled={busy}
                onClick={() => decide(false)}
                className="flex-1 border border-regulus-silver-dim/30 px-4 py-2.5 font-share-tech text-xs uppercase tracking-[0.15em] text-regulus-silver transition-colors hover:border-regulus-silver-dim/60 disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
