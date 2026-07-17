import { getStrategicAccounts } from "@/services/accounts";

const DEMO_USER_ID = "b285847e-45c4-4890-a26e-ac0b6ba208" || "demo-user";

export default async function Home() {
  try {
    const accounts = await getStrategicAccounts(DEMO_USER_ID);

    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          RJB RevOps
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
          Strategic Account & Revenue Operating System
        </p>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-gray-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Strategic Accounts
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {accounts.length} strategic accounts tracked
            </p>

            {accounts.length > 0 ? (
              <div className="space-y-4">
                {accounts.map((account) => (
                  <div
                    key={account.id}
                    className="p-4 border border-gray-100 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition"
                  >
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {account.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {account.industry || "No industry specified"}
                    </p>
                    <div className="mt-2 flex gap-4 text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Score: {account.accountScore || "—"}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        Status: {account.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">
                No strategic accounts yet. Start by creating your first account.
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-gray-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                Contacts
              </h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                —
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-gray-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                Active Deals
              </h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                —
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-gray-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                Pipeline
              </h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                —
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
          <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
            Getting Started
          </h3>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            The database schema is set up in Tiger Cloud. Next: Configure Notion
            sync, upload contact CSVs, and start tracking deals.
          </p>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          RJB RevOps
        </h1>
        <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-800 dark:text-red-200">
            {error instanceof Error
              ? error.message
              : "Unable to load accounts. Check database connection."}
          </p>
        </div>
      </div>
    );
  }
}
