async function testChatbot() {
    try {
        const response = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: "Room available hai?" }),
        });
        const data = await response.json();
        console.log("Input: 'Room available hai?'");
        console.log("Response:", data.response);
        if (data.response && data.response.includes("Haan, rooms available hain")) {
            console.log("TEST PASSED: Availability intent matched.");
        } else {
            console.log("TEST FAILED: Unexpected response.");
        }
    } 
    catch (error) {
        console.error("Test Error:", error);
    }
}

testChatbot();
