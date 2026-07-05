import BaseController from './BaseController.js';
import connection from '../../Config/database_connection.js';

class TestController extends BaseController {

    // Test endpoint
    test(req, res) {
        return this.success(res, null, 'API is working!');
    }

    // Test database connection
    testDatabase(req, res) {
        connection.query('SELECT 1 + 1 AS result', (err, results) => {
            if (err) {
                console.error('Database query error:', err);
                return this.error(res, 'Database connection failed', 500);
            }

            return this.success(res, {
                database: 'connected',
                result: results[0]
            }, 'Database is working!');
        });
    }

    // Example with parameters
    echo(req, res) {
        const { message } = req.body;

        if (!message) {
            return this.error(res, 'Message is required');
        }

        return this.success(res, { echo: message }, 'Message received');
    }
}

export default new TestController();

