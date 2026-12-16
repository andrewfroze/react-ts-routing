import charactersApi from './charactersApi';

afterEach(() => {
  vi.restoreAllMocks();
});

it('requests location details without residents and forwards cancellation', async () => {
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
    new Response(JSON.stringify({ data: { character: { id: '42' } } }), {
      status: 200,
    }),
  );

  const controller = new AbortController();
  await charactersApi.getCharacterById('42', controller.signal);

  const body = fetchMock.mock.calls[0]?.[1]?.body;
  expect(fetchMock.mock.calls[0]?.[1]?.signal).toBe(controller.signal);
  expect(body).toEqual(expect.stringContaining('origin'));
  expect(body).toEqual(expect.stringContaining('location'));
  expect(body).not.toEqual(expect.stringContaining('residents'));
});
