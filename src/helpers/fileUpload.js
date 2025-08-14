export const fileUpload = async( file ) => {
    const cloudUrl = 'https://api.cloudinary.com/v1_1/dbz1soozj/image/upload'

    if ( !file ) throw  new Error('El archivo no se pudo encontrar.')

    const formData = new FormData();
    formData.append( 'upload_preset', 'react-journal' );
    formData.append( 'file', file );

    try {
        const resp = await fetch( cloudUrl, {
            method: 'POST',
            body: formData,
        });

        if ( !resp.ok ) throw new Error('No se pudo subir la imagen.');

        const cloudResp = await resp.json();

        return cloudResp;
        
    } catch (error) {
        console.log( error );
        throw new Error( error.message );
    };
};