import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface ApiResult {
  status: number;
  body: Record<string, unknown>;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error(
      'GEMINI_API_KEY is not configured. Please attach a Gemini API key in Settings > Secrets or Netlify Environment Variables.'
    ) as Error & { status?: number };
    err.status = 503;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function formatAiError(error: unknown): ApiResult {
  const errObj = error as { status?: number; message?: string; code?: number };
  const message = errObj?.message || 'Unable to complete the AI request.';
  const status = errObj?.status || errObj?.code || 500;

  if (
    status === 403 ||
    message.includes('PERMISSION_DENIED') ||
    message.includes('API_KEY_INVALID')
  ) {
    return {
      status: 403,
      body: {
        error:
          'This request requires a valid Gemini API key (or a billing-enabled key for Pro/Carbon/Image models). Check your GEMINI_API_KEY environment variable.',
      },
    };
  }
  if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      body: {
        error:
          'API quota reached or paid-tier access required for this model. Attach a billing-enabled GEMINI_API_KEY in environment settings.',
      },
    };
  }
  if (status === 503) {
    return { status: 503, body: { error: message } };
  }
  const normalizedStatus =
    typeof status === 'number' && status >= 400 && status < 600 ? status : 500;
  return { status: normalizedStatus, body: { error: message } };
}

export function normalizeApiRoute(rawPath: string): string {
  const stripped = rawPath
    .replace(/^\/\.netlify\/functions\/api/, '')
    .replace(/^\/api/, '');
  const clean = stripped.split('?')[0].replace(/\/+$/, '');
  return clean.startsWith('/') ? clean : `/${clean}`;
}

export async function dispatchApiRequest(
  method: string,
  rawPath: string,
  payload: Record<string, unknown> = {}
): Promise<ApiResult> {
  const route = normalizeApiRoute(rawPath);
  const upperMethod = method.toUpperCase();

  if (upperMethod === 'GET' && (route === '/health' || route === '/')) {
    return {
      status: 200,
      body: { status: 'ok', brand: 'Atmabala Gokarna', runtime: 'netlify-ready' },
    };
  }

  if (upperMethod !== 'POST') {
    return { status: 405, body: { error: `Method ${upperMethod} not allowed for ${route}.` } };
  }

  try {
    switch (route) {
      case '/ai/quick-desk': {
        const prompt = typeof payload.prompt === 'string' ? payload.prompt.trim() : '';
        const vertical = typeof payload.vertical === 'string' ? payload.vertical : 'general';
        if (!prompt) {
          return { status: 400, body: { error: 'Please enter a question for the quick desk.' } };
        }
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: prompt,
          config: {
            systemInstruction:
              `You are the fast customer desk assistant for Atmabala Gokarna (Gokarna, Kumta & Uttara Kannada, Karnataka). ` +
              `Active section: ${vertical}. Answer in clear, crisp, practical Indian English in under 120 words with bullet points when helpful. ` +
              `Cover Travels & Cabs (Goa/Mangalore/Hubballi transfers, local sightseeing), Stays (homestays, cottages, temple lodges), ` +
              `Insurance (Motor, Commercial, Health, Term Life), and Welcome Digital Point (Gram One, CSC, PAN, Passport, KPSC/exam forms). ` +
              `Never invent fake booking confirmations; advise confirming final rates via WhatsApp Desk.`,
          },
        });
        return {
          status: 200,
          body: {
            model: 'gemini-3.1-flash-lite',
            text: response.text ?? 'No response received.',
          },
        };
      }

      case '/ai/search': {
        const query = typeof payload.query === 'string' ? payload.query.trim() : '';
        if (!query) {
          return { status: 400, body: { error: 'Please enter a search query.' } };
        }
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents:
            `Answer this query for a visitor or resident in Gokarna, Uttara Kannada, Karnataka using current web information. ` +
            `Be concise, factual, and structured:\n\n${query}`,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });
        const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
        const sources = rawChunks
          .filter((chunk) => chunk.web?.uri)
          .map((chunk) => ({
            title: chunk.web?.title || chunk.web?.uri || 'Source',
            uri: chunk.web?.uri || '',
          }));
        return {
          status: 200,
          body: {
            model: 'gemini-4-hydrogen',
            text: response.text ?? 'No grounded summary available.',
            sources,
          },
        };
      }

      case '/ai/maps': {
        const query = typeof payload.query === 'string' ? payload.query.trim() : '';
        if (!query) {
          return { status: 400, body: { error: 'Please enter a place or route query.' } };
        }
        const lat =
          typeof payload.latitude === 'number' && Number.isFinite(payload.latitude)
            ? payload.latitude
            : 14.5479;
        const lng =
          typeof payload.longitude === 'number' && Number.isFinite(payload.longitude)
            ? payload.longitude
            : 74.3188;

        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents:
            `Provide practical local place guidance near Gokarna, Karnataka for: ${query}. ` +
            `Highlight distances, highlights, and visiting tips clearly.`,
          config: {
            tools: [{ googleMaps: {} }],
            toolConfig: {
              retrievalConfig: {
                latLng: { latitude: lat, longitude: lng },
              },
            },
          },
        });
        const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
        const places = rawChunks
          .filter((chunk) => chunk.maps?.uri)
          .map((chunk) => ({
            title: chunk.maps?.title || 'View on Google Maps',
            uri: chunk.maps?.uri || '',
            reviewSnippets:
              (chunk.maps as { placeAnswerSources?: { reviewSnippets?: Array<{ content?: string }> } })
                ?.placeAnswerSources?.reviewSnippets?.map((s) => s.content || '')
                .filter(Boolean) ?? [],
          }));
        return {
          status: 200,
          body: {
            model: 'gemini-4-hydrogen',
            text: response.text ?? 'No place details found.',
            places,
            coordinates: { latitude: lat, longitude: lng },
          },
        };
      }

      case '/ai/deep-advisor': {
        const prompt = typeof payload.prompt === 'string' ? payload.prompt.trim() : '';
        const topic = typeof payload.topic === 'string' ? payload.topic : 'Multi-Service Planning';
        if (!prompt) {
          return {
            status: 400,
            body: { error: 'Please describe your complex planning or advisory query.' },
          };
        }
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-4-carbon',
          contents: `Topic: ${topic}\n\nClient Request:\n${prompt}`,
          config: {
            systemInstruction:
              `You are a senior local operations & advisory planner for Atmabala Gokarna (Gokarna & Uttara Kannada, Karnataka). ` +
              `Deliver thorough, step-by-step, decision-ready recommendations covering optimal vehicle sizing, route timing, stay proximity, ` +
              `insurance policy structures (Motor/Commercial/Health/Term), or Gram One/CSC document sequencing. ` +
              `Use clean structured headings and practical tables/checklists without hype.`,
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.HIGH,
            },
          },
        });
        return {
          status: 200,
          body: {
            model: 'gemini-4-carbon',
            text: response.text ?? 'No advisory response generated.',
          },
        };
      }

      case '/ai/image-edit': {
        const prompt = typeof payload.prompt === 'string' ? payload.prompt.trim() : '';
        const imageBase64 = typeof payload.imageBase64 === 'string' ? payload.imageBase64 : '';
        const mimeType = typeof payload.mimeType === 'string' ? payload.mimeType : '';
        const aspectRatio = typeof payload.aspectRatio === 'string' ? payload.aspectRatio : '4:3';
        if (!prompt) {
          return {
            status: 400,
            body: { error: 'Please enter an image creation or editing prompt.' },
          };
        }
        const ai = getGeminiClient();
        const parts: Array<{ text: string } | { inlineData: { data: string; mimeType: string } }> =
          [];
        if (imageBase64 && mimeType) {
          parts.push({ inlineData: { data: imageBase64, mimeType } });
        }
        parts.push({ text: prompt });

        const response = await ai.models.generateContent({
          model: 'gemini-nano-banana-2.1',
          contents: { parts },
          config: {
            imageConfig: {
              aspectRatio: ['1:1', '3:4', '4:3', '9:16', '16:9'].includes(aspectRatio)
                ? aspectRatio
                : '4:3',
            },
          },
        });
        let imageUrl: string | null = null;
        let caption = '';
        for (const part of response.candidates?.[0]?.content?.parts ?? []) {
          if (part.inlineData?.data) {
            const mime = part.inlineData.mimeType ?? 'image/png';
            imageUrl = `data:${mime};base64,${part.inlineData.data}`;
          } else if (part.text) {
            caption += part.text;
          }
        }
        if (!imageUrl) {
          return {
            status: 502,
            body: {
              error: caption || 'The model returned no image data. Please try refining your prompt.',
            },
          };
        }
        return {
          status: 200,
          body: { model: 'gemini-nano-banana-2.1', imageUrl, caption: caption.trim() },
        };
      }

      case '/ai/image-hq': {
        const prompt = typeof payload.prompt === 'string' ? payload.prompt.trim() : '';
        const imageSize =
          payload.imageSize === '2K' || payload.imageSize === '4K' ? payload.imageSize : '1K';
        const aspectRatio = typeof payload.aspectRatio === 'string' ? payload.aspectRatio : '16:9';
        if (!prompt) {
          return {
            status: 400,
            body: { error: 'Please enter a prompt for high-resolution image generation.' },
          };
        }
        const validRatio = ['1:1', '3:4', '4:3', '9:16', '16:9'].includes(aspectRatio)
          ? aspectRatio
          : '16:9';

        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-3-pro-image-preview',
          contents: { parts: [{ text: prompt }] },
          config: {
            imageConfig: {
              aspectRatio: validRatio,
              imageSize,
            },
          },
        });
        let imageUrl: string | null = null;
        let caption = '';
        for (const part of response.candidates?.[0]?.content?.parts ?? []) {
          if (part.inlineData?.data) {
            const mime = part.inlineData.mimeType ?? 'image/png';
            imageUrl = `data:${mime};base64,${part.inlineData.data}`;
          } else if (part.text) {
            caption += part.text;
          }
        }
        if (!imageUrl) {
          return {
            status: 502,
            body: {
              error: caption || 'No image was returned. Please refine your prompt and try again.',
            },
          };
        }
        return {
          status: 200,
          body: {
            model: 'gemini-3-pro-image-preview',
            imageSize,
            imageUrl,
            caption: caption.trim(),
          },
        };
      }

      default:
        return { status: 404, body: { error: `API endpoint ${route} not found.` } };
    }
  } catch (error) {
    return formatAiError(error);
  }
}
