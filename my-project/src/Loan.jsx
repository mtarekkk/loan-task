import { useState } from "react";

export default function Loan() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [isEmployee, setIsEmployee] = useState(false);
  const [salary, setSalary] = useState("");

  const isFormValid =
    name.trim() !== "" &&
    phone.trim() !== "" &&
    age.trim() !== "" &&
    salary !== "";

  return (
    <div className="text-white flex items-center justify-center flex-col min-h-screen">
      <form className="bg-[rgb(51,0,170)] flex flex-col items-center justify-center p-5 w-1/2 rounded-2xl">
        <h1 className="text-2xl font-bold mb-2">Requesting a Loan</h1>
        <hr className="w-full mb-4" />

        <label className="mt-2 mb-1">Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full h-[7.5] text-black px-2 outline-none"
        />

        <label className="mt-2 mb-1">Phone Number:</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full h-[7.5] text-black px-2 outline-none"
        />

        <label className="mt-2 mb-1">Age:</label>
        <input
          type="text"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="w-full h-[7.5] text-black px-2 outline-none"
        />

        <label className="mt-2 mb-1">Are You An Employee?</label>
        <input
          type="checkbox"
          checked={isEmployee}
          onChange={(e) => setIsEmployee(e.target.checked)}
          className="mb-2"
        />

        <label className="mt-2 mb-1">Salary:</label>
        <select
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          className="w-full h-[7.5] text-black outline-none"
        >
          <option value="">Select salary</option>
          <option>Less Than 500$</option>
          <option>Between 500$ and 2000$</option>
          <option>Above 2000$</option>
        </select>

        <button
          disabled={!isFormValid}
          className="mt-5 border-none p-4 rounded-lg text-white text-xl
                     bg-[rgb(211,0,127)]
                     disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
