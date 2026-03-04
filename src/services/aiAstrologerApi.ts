import type {
  ApiErrorShape,
  ChartData,
  ChartRequest,
  ChatRequest,
  ChatResponse,
  InterpretRequest,
  InterpretResponse,
} from '@/types/aiAstrologer';

const AI_BASE_URL = import.meta.env.VITE_AI_ASTRO_BASE_URL || 'http://localhost:8000';

function buildHeaders(): HeadersInit {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function requestAi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${AI_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...buildHeaders(),
      ...options.headers,
    },
  });

  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    if (!res.ok) {
      throw new Error('AI astrologer service unavailable');
    }
  }

  if (!res.ok) {
    const err = data as ApiErrorShape;
    throw new Error(err?.message || err?.error || 'AI astrologer request failed');
  }

  return data as T;
}

const fallbackAgents = [
  { id: 'love_guru', name: 'Love Guru', emoji: '💘' },
  { id: 'career_advisor', name: 'Career Advisor', emoji: '💼' },
  { id: 'spiritual_guide', name: 'Spiritual Guide', emoji: '🕉️' },
];

const fallbackResponses = [
  'Aaj ka energy calm hai. Aapko decisions me jaldbazi avoid karni chahiye, especially relationships me.',
  'Career ke liye next 2-3 weeks networking aur skill improvement pe focus rakho. Slow but steady progress dikhega.',
  'Aapka question strong intention dikhata hai. Routine me gratitude aur discipline add karoge to clarity aur confidence dono badhenge.',
  'Communication soft rakho, result better aayega. Financial matters me practical planning se fayda hoga.',
];

function pickFallbackAgent(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes('love') || lower.includes('relationship') || lower.includes('marriage')) {
    return fallbackAgents[0];
  }
  if (lower.includes('career') || lower.includes('job') || lower.includes('business')) {
    return fallbackAgents[1];
  }
  return fallbackAgents[2];
}

function buildFallbackChatResponse(payload: ChatRequest): ChatResponse {
  const agent = pickFallbackAgent(payload.message);
  const index = Math.abs(payload.message.length) % fallbackResponses.length;
  return {
    response: fallbackResponses[index],
    session_id: payload.session_id,
    agent_used: agent.id,
    agent_display_name: agent.name,
    agent_emoji: agent.emoji,
    confidence: 0.74,
    safe: true,
    sanitized: false,
    isFallback: true,
  };
}

function buildFallbackChart(data: ChartRequest): ChartData {
  return {
    type: data.chart_type || 'western',
    datetime: `${data.birth_details.date}T${data.birth_details.time}:00`,
    location: {
      lat: data.birth_details.lat,
      lon: data.birth_details.lon,
      timezone: data.birth_details.timezone || 'UTC',
    },
    planets: {
      Sun: { sign: 'Aries', degree: 13.2, house: 1, retrograde: false },
      Moon: { sign: 'Cancer', degree: 22.1, house: 4, retrograde: false },
      Mercury: { sign: 'Virgo', degree: 7.4, house: 6, retrograde: false },
      Venus: { sign: 'Pisces', degree: 25.3, house: 12, retrograde: false },
      Mars: { sign: 'Capricorn', degree: 4.8, house: 10, retrograde: false },
      Jupiter: { sign: 'Sagittarius', degree: 18.9, house: 9, retrograde: false },
      Saturn: { sign: 'Aquarius', degree: 11.2, house: 11, retrograde: true },
    },
    houses: {
      h1: 'Aries',
      h2: 'Taurus',
      h3: 'Gemini',
      h4: 'Cancer',
      h5: 'Leo',
      h6: 'Virgo',
      h7: 'Libra',
      h8: 'Scorpio',
      h9: 'Sagittarius',
      h10: 'Capricorn',
      h11: 'Aquarius',
      h12: 'Pisces',
    },
    aspects: [
      { planet1: 'Sun', planet2: 'Moon', aspect: 'trine', angle: 120, orb: 2.1, applying: false },
      { planet1: 'Venus', planet2: 'Mars', aspect: 'sextile', angle: 60, orb: 1.5, applying: true },
    ],
    ascendant: { sign: 'Aries', degree: 9.4 },
    midheaven: { sign: 'Capricorn', degree: 14.2 },
  };
}

export const aiAstrologerApi = {
  async healthReady(): Promise<boolean> {
    try {
      const data = await requestAi<{ ready?: boolean }>('/health/ready');
      return Boolean(data?.ready);
    } catch {
      return false;
    }
  },

  async sendMessage(payload: ChatRequest): Promise<ChatResponse> {
    try {
      return await requestAi<ChatResponse>('/chat/', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return buildFallbackChatResponse(payload);
    }
  },

  async clearSession(sessionId: string): Promise<{ message: string; session_id: string; isFallback?: boolean }> {
    try {
      return await requestAi<{ message: string; session_id: string }>(`/chat/${sessionId}`, {
        method: 'DELETE',
      });
    } catch {
      return {
        message: 'Session cleared locally (fallback mode)',
        session_id: sessionId,
        isFallback: true,
      };
    }
  },

  async calculateChart(payload: ChartRequest): Promise<ChartData & { isFallback?: boolean }> {
    try {
      return await requestAi<ChartData>('/chart/calculate', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return {
        ...buildFallbackChart(payload),
        isFallback: true,
      };
    }
  },

  async interpretChart(payload: InterpretRequest): Promise<InterpretResponse> {
    try {
      return await requestAi<InterpretResponse>('/chart/interpret', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return {
        interpretation:
          'Sample interpretation (fallback): Strong fire-water balance dikh raha hai. Relationship aur career dono me growth ka phase hai, lekin consistency aur patience rakhen to better outcomes milenge.',
        focus: payload.focus || 'general',
        isFallback: true,
      };
    }
  },
};
