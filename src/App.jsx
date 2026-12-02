import React, { useState } from "react";

const App = () => {
  const [studentsName, setStudentsName] = useState("");
  const [studentList, setStudentList] = useState([]);

  const addStudent = (e) => {
    e.preventDefault();
    if (studentsName.trim()) {
      setStudentList([...studentList, { id: Date.now(), name: studentsName.trim() }]);
      setStudentsName("");
    }
  };

  const deleteStudent = (id) => {
    const updateList = studentList.filter((item) => item.id !== id);
    setStudentList(updateList);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-6 text-white">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Student Name Board
            </h1>
            <p className="text-xs text-indigo-200 mt-1">
              Manage your classroom roster effortlessly
            </p>
          </div>
          <span className="bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-xs font-semibold px-3 py-1.5 rounded-full">
            Total: {studentList.length}
          </span>
        </div>

        {/* Input Form */}
        <form onSubmit={addStudent} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter student name..."
            value={studentsName}
            onChange={(e) => setStudentsName(e.target.value)}
            className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition cursor-pointer"
          >
            Add
          </button>
        </form>

        {/* Student List */}
        {studentList.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-white/20 rounded-xl">
            <p className="text-sm text-slate-300">No students added yet.</p>
            <p className="text-xs text-slate-400 mt-1">Type a name above to get started!</p>
          </div>
        ) : (
          <ul className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {studentList.map((list, index) => (
              <li
                key={list.id}
                className="flex items-center justify-between bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-3 transition group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-500/30 text-indigo-200 flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="font-medium text-sm text-slate-100">
                    {list.name}
                  </span>
                </div>

                <button
                  onClick={() => deleteStudent(list.id)}
                  className="text-xs font-medium text-rose-400 hover:text-white hover:bg-rose-500/80 px-3 py-1.5 rounded-lg transition cursor-pointer"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;
