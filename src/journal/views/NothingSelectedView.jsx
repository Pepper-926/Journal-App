import { StarOutline } from "@mui/icons-material"
import { Grid, Typography } from "@mui/material"


export const NothingSelectedView = () => {
    return (
        <Grid
            className="animate__animated animate__fadeIn animate__faster"
            container
            spacing={ 0 }
            direction="column"
            justifyContent="center"
            alignItems="center"
            sx={{ minHeight: 'calc(100vh - 110px)', backgroundColor: 'primary.main', padding: 4, borderRadius: 3 }}
        >
            <Grid>
                <StarOutline sx={{ fontSize: 100, color: 'white' }}/>
            </Grid>
            <Grid>
                <Typography variant="h5" color="white" >
                    Selecciona o crea una nota.
                </Typography>
            </Grid>
        </Grid>
    )
}
