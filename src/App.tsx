import "./App.css";
import { CiCircleCheck } from "react-icons/ci";

function App() {
  return (
    <div className="w-full sm:w-[80vw] md:w-[60vw] lg:w-[40vw] sm:mx-auto h-screen">
      <div className="p-4 bg-gray-100 text-center text-2xl font-bold">
        This is my to-do app
      </div>
      <div className="p-4 bg-black text-white h-full">
        <div>
          <h2>Today</h2>
          <p>March 4, 2023</p>
        </div>

        <ol className="text-center mt-4">
          <div className="flex justify-between items-center bg-gray-800 p-4 rounded-sm h-16">
            <div className="flex gap-2">
              <CiCircleCheck className="inline-block text-3xl" />
              <li>Buy groceries</li>
            </div>

            <p>6:00 PM</p>
          </div>
          <div className="flex justify-between background-gray-200 p-2">
            <li>Walk the dog</li>
            <p>7:00 PM</p>
          </div>
        </ol>
      </div>
    </div>
  );
}

export default App;
