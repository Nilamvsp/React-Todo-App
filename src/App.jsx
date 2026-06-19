import { useState } from "react";

function App() {

    const [task, setTask] = useState("");

    const [tasks, setTasks] = useState([]);

    function addTask() {

        if (task.trim() === "") {
            return;
        }

        setTasks([...tasks, task]);

        setTask("");
    }

    function deleteTask(indexToDelete) {

        const updatedTasks = tasks.filter(
            (item, index) => index !== indexToDelete
        );

        setTasks(updatedTasks);
    }

    function editTask(index) {

        setTask(tasks[index]);

        const updatedTasks = tasks.filter(
            (item, i) => i !== index
        );

        setTasks(updatedTasks);
    }

    return (

        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <div className="col-md-6 col-lg-5">

                <div className="card shadow p-4">

                    <h1 className="text-center mb-4">
                        Todo App
                    </h1>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter a task"
                        value={task}
                        onChange={(event) => setTask(event.target.value)}
                    />

                    <button
                        className="btn btn-success mt-3 w-100"
                        onClick={addTask}
                    >
                        Add Task
                    </button>

                    <ul className="list-group mt-4">

                        {tasks.map((item, index) => (

                            <li
                                key={index}
                                className="list-group-item d-flex justify-content-between align-items-center"
                            >

                                <span>{item}</span>

                                <div>

                                    <button
                                        className="btn btn-secondary btn-sm me-2"
                                        onClick={() => editTask(index)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteTask(index)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </li>

                        ))}

                    </ul>

                </div>

            </div>

        </div>

    );
}

export default App;