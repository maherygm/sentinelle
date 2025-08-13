import { Outlet } from "react-router-dom";

const Main = () => {
  return (
    <div className="bg-custom-background h-full w-full overflow-x-hidden ">
      <Outlet />
    </div>
  );
};

export default Main;
