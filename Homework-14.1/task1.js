import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function runTests() {
    console.log("Starting API tests...\n");

    try {
        const getPostResponse = await axios.get(`${BASE_URL}/posts/1`);
        console.log("Test 1: GET /posts/1");
        if (getPostResponse.status === 200 && getPostResponse.data.id === 1) {
            console.log("Success. Status 200. Correct post ID received.");
        } else {
            console.error("Error: Unexpected response for GET /posts/1");
        }

        const getListResponse = await axios.get(`${BASE_URL}/posts`);
        console.log("\nTest 2: GET /posts (список)");
        if (getListResponse.status === 200 && Array.isArray(getListResponse.data)) {
            console.log(`✅ Success: Received an array with ${getListResponse.data.length} elements.`);
        }

        const newPost = {
            title: 'Test Post',
            body: 'Past content',
            userId: 1
        };
        const postResponse = await axios.post(`${BASE_URL}/posts`, newPost);
        console.log("\nTest 3: POST /posts");
     
        if (postResponse.status === 201 && postResponse.data.title === newPost.title) {
            console.log("✅ Success: Resource created, status 201. Returned ID: " + postResponse.data.id);
        }

      
        const commentsResponse = await axios.get(`${BASE_URL}/posts/1/comments`);
        console.log("\nTest 4: GET /posts/1/comments");
        if (commentsResponse.status === 200 && commentsResponse.data[0].postId === 1) {
            console.log("✅ Success: Comments received for correct postId.");
        }


        const userResponse = await axios.get(`${BASE_URL}/users/1`);
        console.log("\nTest 5: GET /users/1");
        const expectedUser = "Leanne Graham";
        if (userResponse.status === 200 && userResponse.data.name === expectedUser) {
            console.log(`✅ Success: User ${expectedUser} found.`);
        }

    } catch (error) {
        console.error("Critical error during API requests:", error.message);
    }

    console.log("\n--- Testing completed ---");
}

runTests();