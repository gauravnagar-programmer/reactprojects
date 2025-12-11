
const LoaderComp = () => {
  return (
    <div className="flex flex-col bg-gray-600 rounded-xl p-4 gap-4">
      <div className="bg-base-100 w-full h-32  rounded-md" />
      <div className="flex flex-col gap-2">
        <div className="bg-base-100 w-full h-4  rounded-md" />
        <div className="bg-base-100 w-4/5 h-4  rounded-md" />
        <div className="bg-base-100 w-full h-4  rounded-md" />
        <div className="bg-base-100 w-2/4 h-4  rounded-md" />
      </div>
    </div>
  );
}

export default LoaderComp;
