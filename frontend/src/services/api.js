const API_URL = "http://127.0.0.1:8000";

/**
 * Get all uploaded documents
 */
export async function getLibrary() {
  const response = await fetch(`${API_URL}/library`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to load library");
  }

  return data;
}

/**
 * Get one document by ID
 */
export async function getDocument(documentId) {
  const response = await fetch(
    `${API_URL}/library/${documentId}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to load document");
  }

  return data;
}

/**
 * Send a message to the AI Tutor for a specific document
 */
export async function sendChatMessage(documentId, message) {
  const response = await fetch(
    `${API_URL}/chat-document`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        document_id: documentId,
        message: message,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Chat request failed"
    );
  }

  return data;
}