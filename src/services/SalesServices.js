const baseUrl = 'http://localhost:8080';

// Function to get the token from local storage
const getToken = () => localStorage.getItem( 'jwtToken' );

// Function to set headers with JWT token
const setHeaders = () => {
    const token = getToken();
    return token ? { 'Authorization': `Bearer ${ token }`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

export const fetchSales = async () => {
    const response = await fetch( `${ baseUrl }/sales`, {
        headers: setHeaders()
    } );
    return handleJsonResponse( response );
};

export const createSale = async ( sale ) => {
    const response = await fetch( `${ baseUrl }/sales`, {
        method: 'POST',
        headers: setHeaders(),
        body: JSON.stringify( sale )
    } );
    return handleJsonResponse( response );
};

export const deleteSale = async ( id ) => {
    const response = await fetch( `${ baseUrl }/sales/${ id }`, {
        method: 'DELETE',
        headers: setHeaders()
    } );
    await handleResponse( response );  // Assuming no content is returned for DELETE
    return response.ok;
};

export const updateSale = async ( sale ) => {
    const response = await fetch( `${ baseUrl }/sales/${ sale.id }`, {
        method: 'PUT',
        headers: setHeaders(),
        body: JSON.stringify( sale )
    } );
    return handleJsonResponse( response );
};

export const authenticateUser = async ( username, password ) => {
    const response = await fetch( `${ baseUrl }/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify( { username, password } )
    } );
    const data = await handleJsonResponse( response );
    return data.jwt;
};

export const registerUser = async ( username, password ) => {
    const response = await fetch( `${ baseUrl }/api/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify( { username, password } )
    } );
    return handleTextResponse( response );
};

export const fetchForecast = async ( confidence ) => {
    const response = await fetch( `${ baseUrl }/forecast`, {
        method: 'POST',
        headers: setHeaders(),
        body: JSON.stringify( { 'confidence': confidence } )
    } );
    return handleJsonResponse( response );
};

export const fetchHeader = async () => {
    const response = await fetch( `${ baseUrl }/header`, {
        headers: setHeaders()
    } );
    return handleTextResponse( response );
};

export const fetchContent = async () => {
    const response = await fetch( `${ baseUrl }/content`, {
        headers: setHeaders()
    } );
    return handleTextResponse( response );
};

const handleResponse = async ( response ) => {
    if ( !response.ok ) {
        // Assuming the server always returns error messages as plain text
        const errorMessage = await response.text();
        throw new Error( errorMessage );
    }
    return response;
};

// For JSON responses
const handleJsonResponse = async ( response ) => {
    const handledResponse = await handleResponse( response );
    return handledResponse.json();
};

// For text responses
const handleTextResponse = async ( response ) => {
    const handledResponse = await handleResponse( response );
    return handledResponse.text();
};

