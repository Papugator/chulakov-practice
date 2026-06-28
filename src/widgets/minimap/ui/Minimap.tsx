export default function Minimap() {
  return (
    <div className="absolute bottom-5 right-5 w-48 h-48 bg-black/70 rounded border border-white z-20 p-2 text-white">
      <div className="text-sm mb-2">
        Мини-карта
      </div>

      <div className="relative w-full h-full bg-gray-800 rounded">
        <div className="absolute w-4 h-4 bg-blue-500 rounded-full left-16 top-16" />

        <div className="absolute w-3 h-3 bg-red-500 rounded-full left-5 top-5" />

        <div className="absolute w-3 h-3 bg-green-500 rounded-full right-5 bottom-5" />
      </div>
    </div>
  );
}