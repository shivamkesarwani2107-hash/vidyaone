
function Loading({ message = "Loading..." }) {
  return (
    <div className="flex min-h-[250px] flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700"></div>

      <p className="text-sm font-medium text-gray-600">
        {message}
      </p>
    </div>
  );
}

export default Loading;
