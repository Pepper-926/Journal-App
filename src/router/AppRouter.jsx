import { Routes, Route, Navigate } from "react-router-dom";
import { JournalRoutes } from "../journal/routes/JournalRoutes";
import { CheckingAuth } from "../ui";
import { useCheckAuth } from "../hooks";
import { AuthRoutes } from "../auth/routes/AuthRoutes";



export const AppRouter = () => {

    const { status } = useCheckAuth();

    if ( status === 'checking') {
        return <CheckingAuth />
    }

    return (
        <Routes>

            {
                ( status === 'authenticated') 
                ? (<Route path="/*" element={ <JournalRoutes /> }/>) //journal app
                : (<Route path="/auth/*" element={ <AuthRoutes /> }/>) //login
            }

            <Route path="/*" element={ <Navigate to="/auth/login" /> }/>

        </Routes>
    )
}
