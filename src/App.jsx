import "./App.css";
import { CiLocationOn } from "react-icons/ci";

function App() {
  return (
    <>
      <div className="min-h-screen flex justify-center items-center border bg-black m-4 rounded-2xl font-mono">
        <div className=" p-10 m-10 text-center">
          <img
            src="/image/aditya.png"
            width={"250px"}
            className="rounded-full border-4 border-pink-600 mx-auto"
          ></img>
          <h3 className="text-center text-5xl dark:text-white">
            {" "}
            Aditya Baitha
          </h3>
          <br />
          <p className="text-fuchsia-500 text-2xl">
            {" "}
            I am a FullStack Developer{" "}
          </p>
          <p className="text-fuchsia-500 text-xl"> Building Web App </p>
          <div className="dark:text-blue-600 rounded-2xl hover:scale-105">
            <div className="text-2xl flex justify-center items-center border-2">
              <CiLocationOn  className="items-center mr-3"/>
              <span>Delhi, INDIA</span>
            </div>
          </div>
        </div>
      </div>
      <div className="min-h-screen flex justify-center items-center border bg-black"></div>
    </>
  );
}

export default App;
