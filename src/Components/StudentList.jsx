
import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function StudentList() {

    const { addFavourite, favourites } = useContext(StudentContext);

    const students = [
        { id: 101, name: "Arun" },
        { id: 102, name: "Priya" },
        { id: 103, name: "Rahul" },
        { id: 104, name: "Divya" },
        { id: 105, name: "Karthik" }
    ];

    return (
        <div style={{ padding: "20px" }}>

            <h1>Student List</h1>

            {students.map((student) => (

                <div key={student.id} style={{
                    border: "1px solid black",
                    padding: "15px",
                    margin: "15px",
                    borderRadius: "10px"
                }}>

                    <h3>{student.name}</h3>

                    <p>Roll Number: {student.id}</p>

                    <button
                        onClick={() => addFavourite(student)}
                        disabled={favourites.some((item) => item.id === student.id)}
                    >
                        {favourites.some((item) => item.id === student.id)
                            ? "Already Added"
                            : "Add to Favourite"}
                    </button>

                </div>

            ))}

        </div>
    );
}

export default StudentList;
