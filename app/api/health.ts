export async function GET() {
  return Response.json(
    {
      status: 'ok',
      timestamp: new Date().toISOString(),
      message: 'Kortex blog is running',
    },
    {
      headers: {
        'Cache-Control': 'no-cache',
      },
    }
  );
}
