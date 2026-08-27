const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface KnowledgeBaseCreateResponse {
  knowledge_base_id: string;
  name: string;
  files_processed: number;
  chunks_created: number;
}

export interface KnowledgeBaseOut {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  file_count: number;
  chunk_count: number;
}

interface APIEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

/**
 * Sends a multipart/form-data POST request to create a new Knowledge Base.
 */
export async function createKnowledgeBase(
  name: string,
  files: File[]
): Promise<KnowledgeBaseCreateResponse> {
  const formData = new FormData();
  formData.append("name", name.trim());
  
  files.forEach((file) => {
    // Backend expects 'files[]' alias for multiple file uploads
    formData.append("files[]", file);
  });

  const response = await fetch(`${API_URL}/api/knowledge-bases/`, {
    method: "POST",
    body: formData,
  });

  const json: APIEnvelope<KnowledgeBaseCreateResponse> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Failed to create knowledge base.");
  }

  return json.data;
}

/**
 * Retrieves the list of active Knowledge Bases from backend storage metadata.
 */
export async function listKnowledgeBases(): Promise<KnowledgeBaseOut[]> {
  const response = await fetch(`${API_URL}/api/knowledge-bases/`);
  const json: APIEnvelope<KnowledgeBaseOut[]> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Failed to retrieve knowledge bases.");
  }

  return json.data;
}
