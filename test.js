import { createRequest, getOpenRequests } from "./firebase/requests.js";

const testRequests = async () => {
  try {
    const requestId = await createRequest(
      "Need help with Recursion",
      "DSA",
      30,
      "Video call",
      "testUser123"
    );

    console.log("✅ Request created with ID:", requestId);

    const openRequests = await getOpenRequests();
    console.log("📋 Open Requests:", openRequests);

  } catch (error) {
    console.error("❌ Error:", error);
  }
};

testRequests();
