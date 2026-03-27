import { Suspense } from "react";
import "./App.css";
import CardInfo from "./components/CardInfo/CardInfo";

const companyInformation = fetch("/json/data.json").then((res) => res.json());

function App() {
  return (
    <>
      <main className="max-w-7xl mx-auto px-4">
        <Suspense
          fallback={<span className="loading loading-dots loading-md"></span>}
        >
          <CardInfo companyInformation={companyInformation}></CardInfo>
        </Suspense>
      </main>
    </>
  );
}

export default App;
