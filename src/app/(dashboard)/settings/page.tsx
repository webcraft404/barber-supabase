export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Configure your working hours and preferences.
        </p>
      </header>

      <div className="card space-y-4">
        <h2 className="text-sm font-medium text-slate-900">Working hours</h2>
        <p className="text-sm text-slate-500">
          This is a placeholder view. Wire this form to your Supabase
          `shops.working_hours` JSONB column to allow editing hours.
        </p>
      </div>
    </div>
  );
}

