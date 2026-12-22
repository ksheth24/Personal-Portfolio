import ScoutContent from "./ScoutContent";

export const metadata = { title: "SCOUT | Keshav Sheth" };

export default function ScoutPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pt-32 pb-16">
      <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-10">
        <ScoutContent />
      </div>
    </main>
  );
}
