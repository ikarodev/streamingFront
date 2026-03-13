import { BotaoVoltar } from "../ContaMobile/botaoVoltar";
import { useState } from "react";
import ConfirmarPlano from "./confirmarPlanoPremium";
import ConfirmarPlanoStandard from "./confirmarPlanoStandard";
import { Standard } from "./standard";
import { Premium } from "./premium";

interface PlanosProps {
  onCancel: () => void;
}

const Planos = ({ onCancel }: PlanosProps) => {
  const [viewConfirmarPlano, setViewConfirmarPlano] = useState(false);
  const [currentPlan, setCurrentPlan] = useState("standard");
  const [selectedPlan, setSelectedPlan] = useState("");

  const handleUpgrade = (newPlan: string) => {
    setCurrentPlan(newPlan);
    setViewConfirmarPlano(false);
  };

  if (viewConfirmarPlano) {
    return selectedPlan === "premium" ? (
      <ConfirmarPlano onCancel={() => setViewConfirmarPlano(false)} onConfirm={handleUpgrade} />
    ) : (
      <ConfirmarPlanoStandard onCancel={() => setViewConfirmarPlano(false)} onConfirm={handleUpgrade} />
    );
  }

  return (
    <div className="laptop:w-[536px] laptop:mr-[100px]">
      <h1 className="text-[30px] mb-10 laptop:text-[40px]">Assinatura</h1>
      <BotaoVoltar onClick={onCancel} />

      <p className="text-[20px] mb-2 font-bold">Altere seu plano</p>
      
      <Standard onUpgrade={() => { setSelectedPlan("standard"); setViewConfirmarPlano(true); }} isCurrent={currentPlan === "standard"} />
      <Premium onUpgrade={() => { setSelectedPlan("premium"); setViewConfirmarPlano(true); }} isCurrent={currentPlan === "premium"} />
    </div>
  );
};

export default Planos;
