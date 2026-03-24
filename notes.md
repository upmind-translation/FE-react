1. Build an auth service/context that validates tokens, exposes login/logout, and drives the route
   guards instead of querying localStorage directly.
2. Wrap the app with QueryClientProvider, migrate API calls to Axios (already installed),
   and encapsulate login/register mutations in React Query hooks for consistent error/loading
   management.
3. Implement real registration logic (validation, confirm password, server call) and remove the
   debug logging from src/pages/register.tsx:8.
4. Flesh out the dashboard with translation features (input form, AI call, history list) so
   protected routes have meaningful content aligned with project goals.
5. Add environment variable documentation and runtime checks to ensure VITE_API_URL and other
   configs are defined before attempting requests.
