import { useState, useEffect } from "react";

function Darkmode() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="border px-3 py-1 rounded flex-5 justify-center bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-white shadow cursor-pointer" >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}

export default Darkmode;
