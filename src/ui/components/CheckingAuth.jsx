import { CircularProgress, Grid } from '@mui/material'

export const CheckingAuth = () => {
    return (
        <Grid
            alignItems="center"
            container
            direction="column"
            justifyContent="center"
            spacing={ 0 }
            sx={{ minHeight: '100vh', backgroundColor: 'primary.main', padding: 4 }}
        >
            <Grid>
                <CircularProgress color='warning' />
            </Grid>
        </Grid>

    )
}
