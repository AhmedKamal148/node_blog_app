import BaseController from '../../../../App/Http/Controllers/BaseController.js';

/**
 * Blog Controller
 */
class BlogController extends BaseController {

    /**
     * Get all blog posts
     */
    index = (req, res) => {
        const posts = [
            { id: 1, title: 'First Post', content: 'Hello World' },
            { id: 2, title: 'Second Post', content: 'Another post' }
        ];

        return this.success(res, { posts }, 'Posts retrieved successfully');
    }

    /**
     * Get single blog post
     */
    show = (req, res) => {
        const { id } = req.params;
        const post = {
            id,
            title: 'Sample Post',
            content: 'This is a sample blog post'
        };

        return this.success(res, { post }, 'Post retrieved successfully');
    }

    /**
     * Create new blog post
     */
    store = (req, res) => {
        const { title, content } = req.body;

        if (!title || !content) {
            return this.error(res, 'Title and content are required', 400);
        }

        const post = {
            id: 3,
            title,
            content,
            created_at: new Date()
        };

        return this.success(res, { post }, 'Post created successfully', 201);
    }

    /**
     * Update blog post
     */
    update = (req, res) => {
        const { id } = req.params;
        const { title, content } = req.body;

        const post = {
            id,
            title,
            content,
            updated_at: new Date()
        };

        return this.success(res, { post }, 'Post updated successfully');
    }

    /**
     * Delete blog post
     */
    destroy = (req, res) => {
        const { id } = req.params;

        return this.success(res, null, `Post ${id} deleted successfully`);
    }
}

// Create a single instance to be used across the app
const blogController = new BlogController();
export default blogController;



