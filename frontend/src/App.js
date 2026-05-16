import React from "react";
import "./App.css";
import BookList from "./components/BookList";

function App() {

    return (

        <div className="app-container">
            <div className="hero-section">
                <h1 className="heading">
                    Palette & Pages
                </h1>

                <p className="sub-heading">
                    Books inspired by art, flavor, photography, and imagination!
                </p>
            </div>
            <BookList />
        </div>
    );
}

export default App;