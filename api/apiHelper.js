class ApiHelper {
    constructor(request) {
        this.request = request;
    }

    async getPost(postId) {
        return await this.request.get(
            `https://jsonplaceholder.typicode.com/posts/${postId}`
        );
    }
}

module.exports = { ApiHelper };