
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import StudentList from "./Components/StudentList";
import FavStudent from "./Components/FavStudent";
import StudentContextProvider from "./Components/StudentContext";

function App() {

    return (

        <StudentContextProvider>

            <BrowserRouter>

                <div style={{
                    backgroundColor: "lightblue",
                    padding: "20px"
                }}>

                    <h2>Favourite Student App</h2>

                    <Link to="/" style={{ marginRight: "20px" }}>
                        Student List
                    </Link>

                    <Link to="/favourite">
                        Favourite Students
                    </Link>

                </div>

                <Routes>

                    <Route path="/" element={<StudentList />} />

                    <Route path="/favourite" element={<FavStudent />} />

                </Routes>

            </BrowserRouter>

        </StudentContextProvider>

    );
}

export default App;
