import { useState, useEffect, useRef } from "react";
import Note from "./components/Note";
import Notification from "./components/Notification";
import Footer from "./components/Footer";
import noteService from "./services/notes";
import LoginForm from "./components/LoginForm";
import Togglable from "./components/Tooglabe";
import NoteForm from "./components/NoteForm";
import useLogin from "./hooks/useLogin";

const App = () => {
    const [notes, setNotes] = useState([]);
    const [showAll, setShowAll] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null)
    const {user, login, loginErrorMessage } = useLogin()

    const noteFormRef = useRef()

    useEffect(() => {
        noteService.getAll().then((initialNotes) => {
        setNotes(initialNotes);
        });
    }, []);

    const loginForm = () => (
        <Togglable buttonLabel='login'>
            <LoginForm
                login={login}
            />
        </Togglable>
    )
    

    const addNote = (noteObject) => {
        noteFormRef.current.toggleVisibility()
        noteService
            .create(noteObject)
            .then(returnedNote => {
                setNotes(notes.concat(returnedNote))
            })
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

    const notesToShow = showAll ? notes : notes.filter((note) => note.important);

    const noteForm = () => (
        <Togglable buttonLabel="new note" ref={noteFormRef}>
            <NoteForm
                createNote={addNote}
            />
        </Togglable>
    )
    const message = loginErrorMessage ?? errorMessage ?? null;
    return (
        <div>
            <h1>Notes</h1>
            <Notification message={message} />
            {user === null ? 
                loginForm() :
                noteForm()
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
