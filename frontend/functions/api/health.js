export function onRequestGet() {
  return new Response(
    JSON.stringify({ status: 'ok', message: 'CoreHub ME Backend API is running' }),
    { headers: { 'Content-Type': 'application/json' } }
  );
}
