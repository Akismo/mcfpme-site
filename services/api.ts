const BASE_URL = 'https://api.mcf-pme.ci/v1'; // Mock URL

export const api = {
  async get<T>(endpoint: string): Promise<T> {
    // Simulation d'un fetch
    console.log(`GET ${BASE_URL}${endpoint}`);
    return {} as T;
  },
  
  async post<T>(endpoint: string, body: any): Promise<T> {
    console.log(`POST ${BASE_URL}${endpoint}`, body);
    return { status: 200, message: 'Success' } as any;
  }
};