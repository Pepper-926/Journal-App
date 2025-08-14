import { useDispatch } from "react-redux";
import { AppBar, IconButton, Toolbar, Typography, Button } from "@mui/material";
import { LogoutOutlined, MenuOutlined } from "@mui/icons-material";
import { startLogout } from "../../store/auth/thunks";
import { clearNotesLogout } from "../../store/journal";


export const NavBar = ({ drawerWidth = 240 }) => {

    const dispatch = useDispatch();

    const onLogout = () => {
        dispatch( clearNotesLogout() );
        dispatch( startLogout() );
    }

    return (
        <AppBar
            position="fixed"
            sx={{ 
                width: { sm: `calc(100% - ${ drawerWidth }px)` },
                ml: { sm: `${ drawerWidth }px`}}}   
        >
            <Toolbar sx={{ width: 'calc(100%)px' }} size={ 12 }>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                >
                    <MenuOutlined />
                </IconButton>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    Journal App
                </Typography>
                <IconButton color="error" onClick={ onLogout }>
                    <LogoutOutlined />
                </IconButton>
            </Toolbar>
        </AppBar>
    )
}
