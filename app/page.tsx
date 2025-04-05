import JournalForm from "@/components/form";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-600 dark:from-emerald-400 dark:to-teal-500">
            Mental Health Journal
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Document your thoughts and feelings to track your emotional well-being over time.
          </p>
        </div>
        <JournalForm />
      </div>
    </main>
  );
}
