import GeneralResponse from '../Responses/GeneralResponse.js';

class BaseController {
    
    // Success response helper
    success(res, data = null, message = 'Success', statusCode = 200) {
        return GeneralResponse.make(data, message, statusCode).toResponse(res);
    }

    // Error response helper
    error(res, message = 'Error', statusCode = 400) {
        return GeneralResponse.errorMessage(message, statusCode).toResponse(res);
    }

    // Not found response
    notFound(res, message = 'Resource not found') {
        return GeneralResponse.errorMessage(message, 404).toResponse(res);
    }

    // Server error response
    serverError(res, message = 'Server error') {
        return GeneralResponse.errorMessage(message, 500).toResponse(res);
    }
}

export default BaseController;

