import { useState, useEffect } from "react";
import Note from "./components/Note";
import Notification from "./components/Notification";
import Footer from "./components/Footer";
import noteService from "./services/notes";
import LoginForm from "./components/LoginForm";
import useUser from "./hooks/useUser";

const App = () => {
    const [notes, setNotes] = useState([]);
    const [newNote, setNewNote] = useState("");
    const [showAll, setShowAll] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null)

    const { username, password, loginErrorMessage, handleLogin,
        handlePasswordChange, handleUsernameChange,user } = useUser()

    useEffect(() => {
        noteService.getAll().then((initialNotes) => {
        setNotes(initialNotes);
        });
    }, []);

    const addNote = (event) => {
        event.preventDefault();
        const noteObject = {
        content: newNote,
        important: Math.random() > 0.5,
        };

        noteService.create(noteObject).then((returnedNote) => {
        setNotes(notes.concat(returnedNote));
        setNewNote("");
        });
    };

    const toggleImportanceOf = (id) => {
        const note = notes.find((n) => n.id === id);
        const changedNote = { ...note, important: !note.important };

        noteService
        .update(id, changedNote)
        .then((returnedNote) => {
            setNotes(notes.map((note) => (note.id !== id ? note : returnedNote)));
        })
        .catch((error) => {
            setErrorMessage(
            `Note '${note.content}' was already removed from server`
            );
            setTimeout(() => {
            setErrorMessage(null);
            }, 5000);
        });
    };

    const handleNoteChange = (event) => {
        setNewNote(event.target.value);
    };

    const notesToShow = showAll ? notes : notes.filter((note) => note.important);

    const noteForm = () => (
        <form onSubmit={addNote}>
            <input value={newNote} onChange={handleNoteChange} />
            <button type="submit">save</button>
        </form>
    )
    const message = loginErrorMessage ?? errorMessage ?? null;
    return (
        <div>
            <h1>Notes</h1>
            <Notification message={message} />

            {user === null ? 
                <LoginForm 
                    onLogin={handleLogin} 
                    username={username} 
                    password={password}
                    onChangeUsername={handleUsernameChange}
                    onChangePassword={handlePasswordChange}
                /> :
                <div>
                    <p>{user.name} logged-in</p>
                    {noteForm()}
                </div>
            }
            
            <div>
                <button onClick={() => setShowAll(!showAll)}>
                show {showAll ? "important" : "all"}
                </button>
            </div>
            <ul>
                {notesToShow.map((note) => (
                <Note
                    key={note.id}
                    note={note}
                    toggleImportance={() => toggleImportanceOf(note.id)}
                />
                ))}
            </ul>
            
            <Footer />
            </div>
    );
};

export default App;
