import { useState } from "react";
import { BotaoVoltar } from "../ContaMobile/botaoVoltar";

interface PaymentHistoryProps {
  data: Array<{
    date: string;
    plan: string;
    paymentMethod: string;
  }>;
  onCancel: () => void;
}

const PaymentHistory = ({ data, onCancel }: PaymentHistoryProps) => {
  const [year, setYear] = useState("2024");

  const handleYearChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setYear(event.target.value);
  };

  return (
    <div className="mobile:p-2 laptop:w-[536px] laptop:mr-[100px] text-white">
      <h1 className="text-[30px] mb-10 laptop:text-[40px]">Assinatura</h1>
      <BotaoVoltar onClick={onCancel} />
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Histórico de Pagamento</h2>
        <select
          value={year}
          onChange={handleYearChange}
          className="bg-black border border-gray-600 rounded-sm px-2 py-1"
        >
          <option value="2024">Ano 2024</option>
          <option value="2023">Ano 2023</option>
          <option value="2022">Ano 2022</option>
        </select>
      </div>
      <div className="p-4 text-[14px] bg-darkGrey overflow-x-auto">
        <table className="mobile:w-screen laptop:w-full border-collapse bg-darkGrey">
          <thead>
            <tr className="border-b border-white">
              <th className="py-2 text-left">Data</th>
              <th className="py-2 text-left">Plano</th> 
              <th className="py-2 text-left">Método de pagamento</th>
            </tr>
          </thead>
          <tbody>
            {data
              .filter((item) => item.date.includes(year))
              .map((item, index) => (
                <tr key={index} className="font-thin border-b border-white">
                  <td className="py-2 mr-7">{item.date}</td>
                  <td className="py-2 mr-7">{item.plan}</td>
                  <td className="py-2 mr-7">{item.paymentMethod}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
