
import { createContext, useState } from "react";

export const StudentContext = createContext();

function StudentContextProvider(props) {

    const [favourites, setFavourites] = useState([]);

    function addFavourite(student) {
        const exist = favourites.find((item) => item.id === student.id);

        if (!exist) {
            setFavourites([...favourites, student]);
        }
    }

    function removeFavourite(id) {
        const updatedList = favourites.filter((item) => item.id !== id);

        setFavourites(updatedList);
    }

    return (
        <StudentContext.Provider value={{ favourites, addFavourite, removeFavourite }}>
            {props.children}
        </StudentContext.Provider>
    );
}

export default StudentContextProvider;
