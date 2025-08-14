import { useEffect, useMemo, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Button, Grid, IconButton, TextField, Typography } from "@mui/material"
import { DeleteOutline, SaveOutlined, UploadFileOutlined } from "@mui/icons-material"
import Swal from "sweetalert2"
import 'sweetalert2/src/sweetalert2.scss';
import { ImageGallery } from "../components"
import { useForm } from "../../hooks/useForm"
import { setActiveNote } from "../../store/journal/journalSlice"
import { startDeletingNote, startLoadingFiles, startSavingNote } from "../../store/journal"


export const NoteView = () => {

    const dispatch = useDispatch();

    const { activeNote, isSaving, messageSave } = useSelector( state => state.journal );

    const { id, body, title, date, onInputChange, formState } = useForm( activeNote );

    const dateString = useMemo(() => {
        const newDate = new Date(date);
        return newDate.toLocaleString('es-MX', {
            timeZone: 'America/Mexico_City',
            dateStyle: 'full',
            timeStyle: 'short'
        });
    }, [date]);


    // Actualizar el current note en el store.journal cada que el form cambia para nada mas buscarlo ahi y guardar cambios en firestore
    useEffect(() => {
      dispatch( setActiveNote( formState ));
    }, [ formState ]);

    // Mostrar PopUps
    useEffect(() => {
        if ( messageSave.length > 0) {
            Swal.fire(
                'Nota Actualizada',
                messageSave,
                'success',
            );
        };
    }, [ messageSave ]);
    
    const fileInputRef = useRef();

    const onSaveNote = () => {
        dispatch( startSavingNote() );
    };

    const onFileInputChange = ({ target }) => {
        if ( target.files === 0 ) return
        
        dispatch( startLoadingFiles( target.files ) );  
    }

    const onDelete = () => {
        dispatch( startDeletingNote() );
    }

    return (
        <Grid
            className="animate__animated animate__fadeIn "
            container
            direction="row"
            justifyContent="space-between"
            sx={{ mb: 1 }}
            alignItems="center"
        >
            <Grid sx={{ mb: 1 }}>
                <Typography fontSize={ 39 } fontWeight="light">{ dateString }</Typography>
            </Grid>
            <Grid>
                <input 
                    type="file"
                    multiple
                    ref={ fileInputRef }
                    onChange={ onFileInputChange }
                    style={{ display: 'none' }}
                />
                <IconButton 
                    color="primary" 
                    disabled={ isSaving }
                    onClick={ () => fileInputRef.current.click() }
                >
                    <UploadFileOutlined sx={{ fontSize: 30 }}/>
                </IconButton>

                <Button color="primary" sx={{ padding: 2 }} onClick={ onSaveNote } disabled={ isSaving }>
                    <SaveOutlined sx={{ mr: 1, fontSize: 30 }}/>
                    Guardar
                </Button>
            </Grid>
            <Grid container size={ 12 }>
                <TextField
                    type="text"
                    variant="filled"
                    placeholder="Ingrese un titulo"
                    fullWidth
                    label="Titulo"
                    sx={{ border: 'none', mb: 1 }}
                    name="title"
                    value={ title }
                    onChange={ onInputChange }
                />
                <TextField
                    type="text"
                    variant="filled"
                    placeholder="¿Que sucedio el dia de hoy?"
                    fullWidth
                    multiline
                    minRows={ 5 }
                    sx={{ border: 'none', mb: 1 }}
                    name="body"
                    value={ body }
                    onChange={ onInputChange }
                />
            </Grid>

            <Grid
                container
                justifyContent='end'
            >
                <Button sx={{ padding: 2 }} color="error" onClick={ onDelete }>
                    <DeleteOutline sx={{ fontSize: 30 }}/>
                    Borrar
                </Button>
            </Grid>

            <ImageGallery images={ activeNote.imageUrls }/>
        </Grid>
    )
}
