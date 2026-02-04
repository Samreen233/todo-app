const Loader = () => {
  return (
    <div className="flex h-64 w-full flex-col items-center justify-center space-y-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
      <p className="text-sm font-medium text-gray-500 animate-pulse">Loading your data...</p>
    </div>
  );
};

export default Loader;
