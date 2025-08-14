import { collection, deleteDoc, doc, setDoc } from "firebase/firestore/lite";
import { FirebaseDB } from "../../firebase";
import { addNewEmptyNote, deleteNoteById, noteUpdated, savingNewNote, setActiveNote, setNotes, setPhotosToActiveNote, setSaving } from "./";
import { fileUpload, loadNotes } from "../../helpers";

export const startNewNote = () => {
    return async( dispatch, getState ) => {

        dispatch( savingNewNote() );

        const { uid } = getState().auth;

        const newNote = {
            title: '',
            body: '',
            date: new Date().getTime(),
        };

        const newDoc = doc( collection( FirebaseDB, `${ uid }/journal/notes` ) );
        await setDoc( newDoc, newNote );

        newNote.id = newDoc.id;

        dispatch( addNewEmptyNote( newNote ) );
        dispatch( setActiveNote( newNote ) );

    };
};

export const startLoadingNotes = () => {
    return async( dispatch, getState ) => {

        const { uid } = getState().auth;

        if ( !uid ) throw new Error ('El UID del usuario no existe.');
        const notes = await loadNotes( uid );
        dispatch( setNotes( notes ) );
    };
};

export const startSavingNote = () => {
    return async( dispatch, getState ) => {
        dispatch( setSaving() );

        const { uid } = getState().auth;
        const { activeNote } = getState().journal;
        const currentDate = new Date().getTime();

        const noteToFirestore = { ...activeNote, date: currentDate };
        delete noteToFirestore.id;

        const docRef = doc( FirebaseDB, `${ uid }/journal/notes/${ activeNote.id }` );
        await setDoc( docRef, noteToFirestore, { merge: true });

        dispatch( noteUpdated( { ...activeNote, date: currentDate }) );
        
    };
};

export const startLoadingFiles = ( files = [] ) => {
    return async( dispatch ) => {
        dispatch( setSaving() );
        const fileUploadPromises = [];

        for (const file of files) {
            fileUploadPromises.push( fileUpload( file ) );
        }

        const cloudResps = await Promise.all( fileUploadPromises );

        const photosUrls = cloudResps.map( cloudResp => {
            return cloudResp.secure_url;
        });

        dispatch( setPhotosToActiveNote( photosUrls ) );
        
    };
};

export const startDeletingNote = () => {
    return async( dispatch, getState ) => {

        const { uid } = getState().auth;
        const { activeNote } = getState().journal;

        const docRef = doc( FirebaseDB, `${ uid }/journal/notes/${ activeNote.id }`);
        await deleteDoc( docRef );

        dispatch( deleteNoteById( activeNote.id ) )
    };
};