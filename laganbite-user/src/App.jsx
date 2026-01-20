import ErrorBoundary from "./components/ErrorBoundary";
import WeeklySchedule from "./pages/WeeklySchedule";

export default function App() {
  return (
    <ErrorBoundary>
      <WeeklySchedule />
    </ErrorBoundary>
  );
}
