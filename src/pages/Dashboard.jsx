import DecisionCard from "../components/DecisionCard";
import PublicNavbar from "../components/PublicNavbar";

export default function Dashboard() {
  return (
    <>
      <h1>Your Decisions</h1>
      <h4>All your decisions at one place</h4>
      <button>New Decision</button>
      <DecisionCard />
    </>
  );
}
