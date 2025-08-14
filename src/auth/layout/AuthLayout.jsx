import { Grid, Typography } from '@mui/material'
import React from 'react'

export const AuthLayout = ({ children, title = '' }) => {
    return (
        <Grid
            alignItems="center"
            container
            direction="column"
            justifyContent="center"
            spacing={ 0 }
            sx={{ minHeight: '100vh', backgroundColor: 'primary.main', padding: 4 }}
        >
            <Grid
                className='box-shadow'
                size={{ xs: 12, sm: 6, md: 4 }}
                sx={{ backgroundColor: 'white', padding: 3, borderRadius: 2 }}
            >
                <Typography variant="h5" sx={{ mb: 1 }}>{ title }</Typography>
                { children }
            </Grid>
        </Grid>
    )
    }
