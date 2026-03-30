function FilterBar({
  filter,
  setFilter,
  activeCount,
  completedCount,
  clearCompleted,
}) {
  return (
    <div className="filter-bar">
      <div className="filters">
        <button
          className={filter === "all" ? "active-filter" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "active" ? "active-filter" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={filter === "completed" ? "active-filter" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <div className="summary">
        <span>Active: {activeCount}</span>
        <span>Completed: {completedCount}</span>
        <button onClick={clearCompleted}>Clear Completed</button>
      </div>
    </div>
  );
}

export default FilterBar;
