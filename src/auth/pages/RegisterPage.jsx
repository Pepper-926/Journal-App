import { useMemo, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link as RouterLink } from "react-router-dom"
import { Alert, Button, Grid, TextField, Typography } from "@mui/material"
import { AuthLayout } from "../layout/AuthLayout"
import { Link } from "react-router-dom"
import { useForm } from "../../hooks"
import { startCreatingUserWithEmailPassword } from "../../store/auth/thunks"

const formData = {
    displayName: '',
    email: '',
    password: '',
};

const formValidations = {
    email: [ ( value = '' ) => value.includes( '@' ), 'El correo debe de tener un @.' ],
    password: [ ( value = '' ) => value.length >= 6, 'El password debe de tener mas de 6 letras.' ],
    displayName: [ ( value = '' ) => value.length >= 1, 'El nombre es obligatorio' ],
}

export const RegisterPage = () => {

    const dispatch = useDispatch();
    const [formSubmitted, setFormSubmitted] = useState(false);

    const { status, errorMessage } = useSelector( state => state.auth );

    const isCheckingAuthentication = useMemo( () => status === 'checking', [status] );

    const { displayName, email, password, onInputChange, displayNameValid, emailValid, passwordValid, isFormValid, formState } = useForm( formData, formValidations );

    const onSubmit = ( event ) => {
        event.preventDefault();
        setFormSubmitted( true );
        if ( !isFormValid ) return
        dispatch( startCreatingUserWithEmailPassword( formState ) );
    };

    return (
            <AuthLayout title='Register'>
                <form onSubmit={ onSubmit } className="animate__animated animate__fadeIn animate__faster">
                    <Grid container>
                        <Grid size={{ xs: 12 }} sx={{ marginTop: 2 }}>
                            <TextField 
                                fullWidth
                                label="Nombre" 
                                placeholder="Tu nombre"
                                type="text"
                                name="displayName"
                                value={ displayName }
                                onChange={ onInputChange }
                                error={ !!displayNameValid && formSubmitted }
                                helperText={ (displayNameValid && formSubmitted) ? displayNameValid : null }
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }} sx={{ marginTop: 2 }}>
                            <TextField 
                                autoComplete="username"
                                fullWidth
                                label="Correo" 
                                placeholder="correo@example.com"
                                type="email"
                                name="email"
                                value={ email }
                                onChange={ onInputChange }
                                error={ !!emailValid && formSubmitted }
                                helperText={ (emailValid && formSubmitted) ? emailValid : null }
                            />
                        </Grid>
                       
                        <Grid size={{ xs: 12 }} sx={{ marginTop: 2 }}>
                            <TextField 
                                autoComplete="current-password"
                                fullWidth
                                label="Contraseña" 
                                placeholder="password"
                                type="password"
                                name="password"
                                value={ password }
                                onChange={ onInputChange }
                                error={ !!passwordValid && formSubmitted }
                                helperText={ (passwordValid && formSubmitted) ? passwordValid : null }
                            />
                        </Grid>

                        <Grid container spacing={ 2 } sx={{ mb: 2, mt: 1 }} size={ 12 }>                         
                            <Grid size={{ xs: 12 }} display={ errorMessage === 'Firebase: Error (auth/email-already-in-use).' ? '' : 'none' }>
                                <Alert severity="error">Este correo ya esta registrado.</Alert>
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <Button variant="contained" fullWidth type="submit" disabled={ isCheckingAuthentication }>
                                    Crear cuenta
                                </Button>
                            </Grid>
                        </Grid>

                        <Grid container direction='row' justifyContent='end' size={ 12 }>
                            <Typography sx={{ mr: 1 }}>¿Ya tienes cuenta?</Typography>
                            <Link component={ RouterLink } color="inherit" to='/auth/login'>
                                Iniciar sesion
                            </Link>
                        </Grid>
                    </Grid>
                </form>
            </AuthLayout>
    )
}
