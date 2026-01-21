export default function Profile() {
  return (
    <div className="p-10">
      <h1 className="text-3xl mb-4">Profile</h1>

      <div className="bg-card p-6 rounded-xl w-96">
        <p><b>Name:</b> Om Pande</p>
        <p><b>Email:</b> om@example.com</p>
        <p className="mt-3 text-sm text-gray-400">
          Generated Datasets: 12
        </p>
      </div>
    </div>
  );
}
