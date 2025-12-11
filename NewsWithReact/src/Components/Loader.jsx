import LoaderComp from "./LoaderComponent";


const Loader = () => {
  return (
    <div className="grid grid-cols-4 gap-5 h-80">
      <LoaderComp/>
      <LoaderComp/>
      <LoaderComp/>
      <LoaderComp/>
    </div>
  );
}



export default (Loader);