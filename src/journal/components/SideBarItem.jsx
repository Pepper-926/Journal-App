import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Grid, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import { TurnedInNot } from '@mui/icons-material'
import { setActiveNote } from '../../store/journal/journalSlice';

const titleSize = 17;
const bodyMaxSize = 65;
const bodyMinSize = 16;

export const SideBarItem = ({ title = '' , body = '', date, id, imageUrls = [] }) => {

    const note = { id, title, body, date, imageUrls };
    const { activeNote } = useSelector( state => state.journal );

    const dispatch = useDispatch();

    const newTitle = useMemo( () => {
        return title.length > titleSize 
        ? title.substring( 0, titleSize ).concat('...')
        : title;
    }, [title]);

    const newBody = useMemo( () => {
        return body.length > bodyMaxSize 
        ? body.substring( 0, bodyMaxSize ).concat('...')
        : body;
    }, [body]);

    const onClickNote = () => {
        dispatch( setActiveNote( note ) );
    };

    return (
        <ListItem 
            disablePadding
        >
            <ListItemButton onClick={ onClickNote } selected={ (!!activeNote) ? ( note.id === activeNote.id ) : false }>
                <ListItemIcon>
                    <TurnedInNot />
                </ListItemIcon>
                <Grid container>
                    <ListItemText primary={ newTitle }></ListItemText>
                    <ListItemText secondary={ newBody }></ListItemText>
                </Grid>
            </ListItemButton>
        </ListItem>
    )
}
