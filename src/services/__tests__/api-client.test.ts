import { describe, expect, it, vi } from 'vitest';
import { ApiClient, ApiError } from '@/services/api-client';
import { HttpHardwareShopService } from '@/services/hardware-shop-service';
import { INITIAL_AI_CONFIG } from '@/data/ai-config';

describe('ApiClient & HttpHardwareShopService', () => {
  it('sends Bearer authorization headers and builds query strings for external API', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify([]), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    );

    const client = new ApiClient({
      baseUrl: 'https://api.hardwareshop.local/',
      getAuthToken: () => 'jwt-token-123',
      fetcher: mockFetch,
    });
    const service = new HttpHardwareShopService(client);

    await service.listProducts({ category: 'GPU', query: 'rtx', page: 2 });

    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.hardwareshop.local/products?category=GPU&q=rtx&page=2',
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          Authorization: 'Bearer jwt-token-123',
          Accept: 'application/json',
        }),
      })
    );
  });

  it('calls AI chat, pending action confirmation, and admin config endpoints', async () => {
    const mockFetch = vi.fn().mockImplementation(() =>
      Promise.resolve(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      )
    );

    const client = new ApiClient({
      baseUrl: 'http://localhost:3333',
      fetcher: mockFetch,
    });
    const service = new HttpHardwareShopService(client);

    await service.sendAiMessage('session-1', 'Monte um PC');
    expect(mockFetch).toHaveBeenNthCalledWith(
      1,
      'http://localhost:3333/ai/chat',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ sessionId: 'session-1', content: 'Monte um PC' }),
      })
    );

    await service.confirmAiPendingAction('act-99');
    expect(mockFetch).toHaveBeenNthCalledWith(
      2,
      'http://localhost:3333/ai/actions/act-99/confirm',
      expect.objectContaining({ method: 'POST' })
    );

    await service.updateAiConfig(INITIAL_AI_CONFIG, 'sk-live-9999');
    expect(mockFetch).toHaveBeenNthCalledWith(
      3,
      'http://localhost:3333/admin/ai-config',
      expect.objectContaining({ method: 'PUT' })
    );
  });

  it('throws structured ApiError on non-OK HTTP responses and handles 204 No Content', async () => {
    const mockFetch = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ message: 'Unauthorized', code: 'AUTH_INVALID' }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        })
      );

    const client = new ApiClient({ baseUrl: 'http://localhost:3333', fetcher: mockFetch });
    const service = new HttpHardwareShopService(client);

    await expect(service.deleteProduct('prod-1')).resolves.toBeUndefined();

    await expect(service.listCart()).rejects.toMatchObject({
      name: 'ApiError',
      status: 401,
      code: 'AUTH_INVALID',
      message: 'Unauthorized',
    } satisfies Partial<ApiError>);
  });
});
