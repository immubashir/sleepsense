export default function UserDashboard({ params }: { params: { userId: string } }) {
    return (
      <div>
        <h2 className="text-xl font-semibold">Welcome User: {params.userId}</h2>
        {/* Fetch personalized data here later */}
      </div>
    );
  }
  