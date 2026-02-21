function FilterBar({ filter, setFilter }) {
  return (
    <div className="border p-2 gap-1.5 flex flex-col">
      <h3>Filter Tasks</h3>
      <div className="border py-2 flex gap-2 w-fit px-2 ">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 transition 
            ${
              filter === "all"
                ? "bg-gray-100 text-black font-semibold"
                : "bg-black"
            }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`px-3 py-1 transition 
            ${
              filter === "active"
                ? "bg-gray-100 text-black font-semibold"
                : "bg-black"
            }`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-3 py-1 transition 
            ${
              filter === "completed"
                ? "bg-gray-100 text-black font-semibold"
                : "bg-black"
            }`}
        >
          Completed
        </button>
      </div>

      <p className=" border w-fit px-2 py-2">Current Filter : {filter}</p>
    </div>
  );
}

export default FilterBar;
