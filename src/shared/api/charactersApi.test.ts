import charactersApi from './charactersApi';

afterEach(() => {
  vi.restoreAllMocks();
});

it('sends the requested page and name filter and preserves empty results', async () => {
  const characters = {
    info: { count: null, pages: null, next: null, prev: null },
    results: [],
  };
  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response(JSON.stringify({ data: { characters } }), { status: 200 }));
  const controller = new AbortController();

  await expect(charactersApi.getCharacters(2, 'rick', controller.signal)).resolves.toEqual(
    characters,
  );

  const options = fetchMock.mock.calls[0]?.[1];
  if (typeof options?.body !== 'string') {
    throw new TypeError('Missing GraphQL request body');
  }
  const body: { query: string; variables: { page: number; name: string } } = JSON.parse(
    options.body,
  );
  expect(body.query).toContain('characters(page: $page, filter: { name: $name })');
  expect(body.variables).toEqual({ page: 2, name: 'rick' });
  expect(options.signal).toBe(controller.signal);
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
