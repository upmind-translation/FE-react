import type { ReactNode } from "react";
import PrivateLayout from "../components/PrivateLayout";
import { usePrivateNavItems } from "../hooks/usePrivateNavItems";
import { useProfileQuery } from "../hooks/useProfileQuery";
import { useClaimFreeBalance } from "../hooks/useClaimFreeBalance";
import { useGenerateToken } from "../hooks/useGenerateToken";

export default function DashboardPage() {
  const navItems = usePrivateNavItems();
  const { data, isLoading, isError, error } = useProfileQuery();
  const claimMutation = useClaimFreeBalance();
  const generateTokenMutation = useGenerateToken();

  const handleClaim = async () => {
    try {
      await claimMutation.mutateAsync();
    } catch (mutationError) {
      console.error("Claim balance error:", mutationError);
    }
  };

  const handleGenerateToken = async () => {
    try {
      await generateTokenMutation.mutateAsync();
    } catch (mutationError) {
      console.error("Generate token error:", mutationError);
    }
  };

  return (
    <PrivateLayout navItems={navItems} activeKey="dashboard">
      <div className="dashboard-panel">

        {isLoading && <p className="mt-6 text-sm text-slate-500">Memuat data profil...</p>}
        {isError && (
          <p className="mt-6 text-sm text-red-500">
            {error instanceof Error ? error.message : "Gagal memuat profil."}
          </p>
        )}

        {data && !isLoading && !isError && (
          <div className="mt-6 space-y-6">
            <div className="grid gap-5 md:grid-cols-3">
              <SummaryCard label="Email" value={data.email} />
              <SummaryCard
                label="Tanggal Bergabung"
                value={new Date(data.createdAt).toLocaleDateString("id-ID", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              />
              <SummaryCard label="Sisa Token" value={data.balance.toString()}>
                {!data.alreadyClaim && (
                  <button
                    type="button"
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-900 px-4 py-1.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white disabled:opacity-60"
                    onClick={handleClaim}
                    disabled={claimMutation.isPending}
                  >
                    {claimMutation.isPending ? "Memproses..." : "Klaim token gratis"}
                  </button>
                )}
              </SummaryCard>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-slate-900">
              <p className="text-xs uppercase tracking-widest text-slate-400">Token Akses</p>
              <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <code className="rounded-xl bg-white px-4 py-2 text-sm text-slate-700 shadow-inner">
                  {data.token}
                </code>
                <button
                  type="button"
                  className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
                  onClick={handleGenerateToken}
                  disabled={generateTokenMutation.isPending}
                >
                  {generateTokenMutation.isPending ? "Menggenerasi..." : "Generate token baru"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PrivateLayout>
  );
}

type SummaryCardProps = {
  label: string;
  value: string;
  children?: ReactNode;
};

function SummaryCard({ label, value, children }: SummaryCardProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <p className="text-xs uppercase tracking-widest text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-semibold text-slate-900">{value}</p>
      {children}
    </div>
  );
}
