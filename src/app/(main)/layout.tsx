import Footer from "@/components/footer";
import Header from "@/components/header";
import React from "react";

type Props = {
  children: React.ReactNode;
};

const MainLayout: React.FC<Props> = ({ children }) => {
  return (
    <div>
      <Header />
      <main className="mt-18">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
