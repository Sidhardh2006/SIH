const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export type OutputType =
  | "video"
  | "linkedin"
  | "twitter_x"
  | "advisory"
  | "infographic"
  | "executive_summary"
  | "presentation";

export interface GenerationRequest {
  knowledge_base_id: string;
  outputs: OutputType[];
  query: string;
  category: string;
  tone: string;
  audience?: string;
  additional_instructions?: string;
}

export interface DeliverableOut {
  type: OutputType;
  title: string;
  content: string;
}

export interface SourceChunkOut {
  file_name: string;
  chunk_id: string;
  text: string;
}

export interface GenerationResponse {
  generation_id: string;
  knowledge_base_id: string;
  query: string;
  status: string;
  retrieved_chunks: number;
  deliverables: DeliverableOut[];
  source_chunks: SourceChunkOut[];
}

interface APIEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

/**
 * Triggers complete scoped RAG content generation on the FastAPI backend.
 */
export async function generateContent(
  payload: GenerationRequest
): Promise<GenerationResponse> {
  const response = await fetch(`${API_URL}/api/generation/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const json: APIEnvelope<GenerationResponse> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Content generation failed.");
  }

  return json.data;
}

/**
 * Retrieves a past generation result by its unique generation run ID.
 */
export async function getGenerationResult(
  generationId: string
): Promise<GenerationResponse> {
  const response = await fetch(`${API_URL}/api/generation/${generationId}`);
  const json: APIEnvelope<GenerationResponse> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Failed to retrieve generation result.");
  }

  return json.data;
}

/**
 * Request regeneration of exactly one deliverable type for an active run configuration.
 */
export async function regenerateDeliverable(
  generationId: string,
  outputType: OutputType
): Promise<GenerationResponse> {
  const response = await fetch(`${API_URL}/api/generation/regenerate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      generation_id: generationId,
      output_type: outputType,
    }),
  });

  const json: APIEnvelope<GenerationResponse> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Failed to regenerate deliverable.");
  }

  return json.data;
}
