export default function AdminHeader({ title }) {
  return (
    <header className="bg-white px-6 py-4 flex justify-between items-center shadow-sm">
      <h1 className="text-xl font-semibold text-green-700">{title}</h1>
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 bg-green-200 text-green-800 flex items-center justify-center rounded-full font-bold">
          A
        </div>
        <span className="text-sm text-gray-600">Admin</span>
      </div>
    </header>
  );
}
