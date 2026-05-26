export default function StatsPanel({ stats }) {
  const total = stats?.total || 0;
  const interviewRate = stats?.interviewRate || 0;
  const offerRate = stats?.offerRate || 0;

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-xl shadow">
        <p>Total</p>
        <h2 className="text-xl font-bold">{total}</h2>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <p>Interview Rate</p>
        <h2 className="text-xl font-bold text-yellow-500">
          {interviewRate.toFixed(1)}%
        </h2>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <p>Offer Rate</p>
        <h2 className="text-xl font-bold text-green-500">
          {offerRate.toFixed(1)}%
        </h2>
      </div>
    </div>
  );
}