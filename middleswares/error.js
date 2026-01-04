const createError = (status, message, details= null ) =>{


    const error = new Error()
    


    error.status = status

    

    error.message = message

   
    

    error.details = details

    return error;
}

module.exports = createError