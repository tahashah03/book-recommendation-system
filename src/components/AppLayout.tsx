import { Outlet } from "react-router-dom";
import { type FC } from "react";
import Header from "./Header";

const AppLayout: FC = () => {
  return (
    <div className="container">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
