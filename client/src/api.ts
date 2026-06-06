// api.ts
const API_BASE = 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('ujjwal_admin_token');
  const headers: Record<string, string> = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export async function request(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE}${endpoint}`;
  const headers = {
    ...getHeaders(),
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = 'An error occurred';
    try {
      const parsed = JSON.parse(errorText);
      errorMessage = parsed.error || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    throw new Error(errorMessage);
  }

  // Handle empty responses
  if (response.status === 204) return null;
  
  return response.json();
}

export const api = {
  // Auth
  login: async (email: string, password: string) => {
    return request('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
  },
  getMe: async () => {
    return request('/auth/me');
  },

  // Projects
  getProjects: async (category?: string, featured?: boolean) => {
    let qs = '';
    const params = [];
    if (category) params.push(`category=${encodeURIComponent(category)}`);
    if (featured) params.push(`featured=true`);
    if (params.length) qs = `?${params.join('&')}`;
    return request(`/projects${qs}`);
  },
  getProject: async (id: number) => {
    return request(`/projects/${id}`);
  },
  createProject: async (formData: FormData) => {
    // Note: Do NOT set Content-Type header; browser will automatically set boundary for FormData
    return request('/projects', {
      method: 'POST',
      body: formData,
    });
  },
  updateProject: async (id: number, data: any) => {
    return request(`/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },
  deleteProject: async (id: number) => {
    return request(`/projects/${id}`, {
      method: 'DELETE',
    });
  },

  // Leads
  getLeads: async () => {
    return request('/leads');
  },
  createLead: async (leadData: {
    name: string;
    email?: string;
    phone: string;
    projectType: string;
    estimatedCost?: number;
    notes?: string;
  }) => {
    return request('/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leadData),
    });
  },
  updateLead: async (id: number, data: { status?: string; notes?: string; assignedTo?: string }) => {
    return request(`/leads/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },
  deleteLead: async (id: number) => {
    return request(`/leads/${id}`, {
      method: 'DELETE',
    });
  },

  // Contact Requests
  getContacts: async () => {
    return request('/contacts');
  },
  createContact: async (contactData: { name: string; email: string; phone?: string; message: string }) => {
    return request('/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData),
    });
  },
  updateContact: async (id: number, data: { status: string }) => {
    return request(`/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },

  // Testimonials
  getTestimonials: async () => {
    return request('/testimonials');
  },
  createTestimonial: async (testimonialData: {
    clientName: string;
    companyName?: string;
    review: string;
    rating: number;
    beforeAfterStory?: string;
    videoUrl?: string;
    imageUrl?: string;
  }) => {
    return request('/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testimonialData),
    });
  },
  deleteTestimonial: async (id: number) => {
    return request(`/testimonials/${id}`, {
      method: 'DELETE',
    });
  },

  // Blogs
  getBlogs: async () => {
    return request('/blogs');
  },
  getBlog: async (id: number) => {
    return request(`/blogs/${id}`);
  },
  createBlog: async (blogData: {
    title: string;
    excerpt: string;
    content: string;
    coverImage: string;
    author?: string;
  }) => {
    return request('/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(blogData),
    });
  },
  deleteBlog: async (id: number) => {
    return request(`/blogs/${id}`, {
      method: 'DELETE',
    });
  },

  // Analytics
  getAnalytics: async () => {
    return request('/analytics');
  },
};
