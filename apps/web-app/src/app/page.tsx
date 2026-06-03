import PlannerApp from "./PlannerApp";
import { readPlannerState } from "../services/storage";
import { AgentOffice } from "../components/AgentOffice";

export default async function HomePage() {
  const initialState = await readPlannerState();

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto p-4 flex justify-center">
        <AgentOffice isScraping={false} isGeneratingAI={false} />
      </div>
      <PlannerApp initialState={initialState} />
    </div>
  );
}
