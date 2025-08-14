import { createSlice } from '@reduxjs/toolkit';

export const journalSlice = createSlice({
    name: 'journal',
    initialState: {
        isSaving: false,
        messageSave: '',
        notes: [],
        activeNote: null,
    },
    reducers: {
        savingNewNote: ( state ) => {
            state.isSaving = true;
        },
        addNewEmptyNote: ( state, action ) => {
            state.notes.push( action.payload );
            state.isSaving = false;
        },
        setActiveNote: ( state, action ) => {
            state.activeNote = action.payload;
            state.messageSave = '';
        },
        setNotes: ( state, action ) => {
            state.notes = action.payload;
        },
        setSaving: ( state ) => {
            state.isSaving = true;
            state.messageSave = '';
        },
        noteUpdated: ( state, action ) => {
            state.isSaving = false;
            state.notes = state.notes.map( note => {
                if ( note.id  === action.payload.id ) return action.payload;
                return note;
            });
            state.messageSave = `"${ action.payload.title }" guardado correctamente!!!`;
            state.activeNote.date = action.payload.date; // cambiar de lugar
        },
        setPhotosToActiveNote: ( state, action ) => {
            state.activeNote.imageUrls = [ ...state.activeNote.imageUrls, ...action.payload ];
            state.isSaving = false;
        },
        deleteNoteById: ( state, action ) => {
            state.activeNote = null;
            state.notes = state.notes.filter( note => note.id !== action.payload );
        },
        clearNotesLogout: ( state ) => {
            state.isSaving = false;
            state.messageSave = '';
            state.notes =[];
            state.activeNote = null;
        },
    }
});


// Action creators are generated for each case reducer function
export const {
  addNewEmptyNote,
  clearNotesLogout,
  deleteNoteById,
  noteUpdated,
  savingNewNote,
  setActiveNote,
  setNotes,
  setPhotosToActiveNote,
  setSaving,
} = journalSlice.actions;
