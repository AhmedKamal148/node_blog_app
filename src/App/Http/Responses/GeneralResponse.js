class GeneralResponse {

    static SUCCESS_MESSAGE = 'operation_done';
    static ERROR_MESSAGE = 'error_happened';


    constructor(data = null, message = null, statusCode = 200) {
        this.data = data;
        this.message = message;
        this.statusCode = statusCode;
    }


    static make(data = null, message = null, statusCode = 200) {
        return new GeneralResponse(data, message, statusCode);
    }


    static successMessage(message = null, statusCode = 200) {
        return new GeneralResponse(
            null,
            message || GeneralResponse.SUCCESS_MESSAGE,
            statusCode
        );
    }


    static errorMessage(message = null, statusCode = 400) {
        return new GeneralResponse(
            null,
            message || GeneralResponse.ERROR_MESSAGE,
            statusCode
        );
    }


    toResponse(response) {
        const basicResponseData = {
            message: this.message,
            data: this.data
        };

        // Filter out null/undefined values
        const filteredData = Object.fromEntries(
            Object.entries(basicResponseData).filter(([_, value]) => value !== null && value !== undefined)
        );

        return response
            .status(this.statusCode)
            .json(filteredData);
    }


    getResponse() {
        const basicResponseData = {
            message: this.message,
            data: this.data
        };

        return {
            statusCode: this.statusCode,
            body: Object.fromEntries(
                Object.entries(basicResponseData).filter(([_, value]) => value !== null && value !== undefined)
            )
        };
    }


    withErrorCode(code = 400) {
        this.statusCode = code;
        return this;
    }


    withStatusCode(code = 200) {
        this.statusCode = code;
        return this;
    }


    withMessage(message = null) {
        this.message = message || GeneralResponse.SUCCESS_MESSAGE;
        return this;
    }


    withData(data) {
        this.data = data;
        return this;
    }
}

export default GeneralResponse;

