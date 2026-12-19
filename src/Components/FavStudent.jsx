
import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function FavStudent() {

    const { favourites, removeFavourite } = useContext(StudentContext);

    return (
        <div style={{ padding: "20px" }}>

            <h1>Favourite Students</h1>

            {favourites.length === 0 ? (

                <h3>No favourite students added yet</h3>

            ) : (

                favourites.map((student) => (

                    <div key={student.id} style={{
                        border: "1px solid black",
                        padding: "15px",
                        margin: "15px",
                        borderRadius: "10px"
                    }}>

                        <h3>{student.name}</h3>

                        <p>Roll Number: {student.id}</p>

                        <button onClick={() => removeFavourite(student.id)}>
                            Remove
                        </button>

                    </div>

                ))

            )}

        </div>
    );
}

export default FavStudent;
