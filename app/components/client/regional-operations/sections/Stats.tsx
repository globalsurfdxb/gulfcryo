import StatCards from "@/app/components/common/StatCards";
import type { StatsData } from "../types";

const Stats = ({ data }: { data: StatsData }) => (
  <section className="py-140">
    <div className="container">
      <StatCards stats={data.stats} />
    </div>
  </section>
);

export default Stats;
