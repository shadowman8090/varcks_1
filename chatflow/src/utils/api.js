// API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Generate conversation ID (you can modify this logic as needed)
export function generateConversationId() {
  return `convo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

const secret = 'eyJhbGciOiJIUzI1NiIsImtpZCI6Im1ZSU9yQ3BoRVo3M2RsV1EiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2dhb3h3dnRocHFraG56Y2h0c3NtLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiJkZjVlYWJmYy03NDQ0LTQ2YTQtYTg4Yy1kNzFlZWYyNDVlMzIiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzU4NTY0MjI0LCJpYXQiOjE3NTg1NjA2MjQsImVtYWlsIjoicGFuZGV5YXl1c2g0MTAxQGdtYWlsLmNvbSIsInBob25lIjoiIiwiYXBwX21ldGFkYXRhIjp7InByb3ZpZGVyIjoiZW1haWwiLCJwcm92aWRlcnMiOlsiZW1haWwiXX0sInVzZXJfbWV0YWRhdGEiOnsiZW1haWwiOiJwYW5kZXlheXVzaDQxMDFAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob25lX3ZlcmlmaWVkIjpmYWxzZSwic3ViIjoiZGY1ZWFiZmMtNzQ0NC00NmE0LWE4OGMtZDcxZWVmMjQ1ZTMyIiwic3Vic2NyaXB0aW9uX3RpZXIiOiJmcmVlIn0sInJvbGUiOiJhdXRoZW50aWNhdGVkIiwiYWFsIjoiYWFsMSIsImFtciI6W3sibWV0aG9kIjoicGFzc3dvcmQiLCJ0aW1lc3RhbXAiOjE3NTg1NjA2MjR9XSwic2Vzc2lvbl9pZCI6IjhlMjUxNDMwLTU5MmQtNDY1Zi04YzcxLTE1NWU1ZjRmMDk2NSIsImlzX2Fub255bW91cyI6ZmFsc2V9.BJe7cZ-XGT_BaPOJ5dIRmtdun0VinsJIO9TPJcRZa-M';

// Single function to handle all chat requests
export async function sendChatRequest({
  convId = [],
  chatId,
  query,
  model = 'auto',
  isPowerMode = false,
}) {
  try {
    const always='auto';
    const response = await fetch(`${API_BASE_URL}/chat/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        convId,
        chatId,
        query,
        always,
        isPowerMode,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}
