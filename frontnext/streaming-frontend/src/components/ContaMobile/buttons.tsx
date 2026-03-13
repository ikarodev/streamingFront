interface ButtonsProps {
  onCancel: () => void;
  onNext: () => void;
  children: string;
}

const Buttons = ({ onCancel, onNext, children }: ButtonsProps) => {
  return (
    <div
      className="flex flex-col justify-between gap-2
    laptop:flex-row laptop:justify-start laptop:mt-10"
    >
      <button
        type="button"
        onClick={onCancel}
        className="w-full bg-transparent border text-white border-white px-4 py-2 rounded-md"
      >
        Cancelar
      </button>
      <button
        type="submit"
        onClick={onNext}
        className="w-full bg-slate-50 text-black font-semibold px-4 py-2 rounded-md"
      >
        {children}
      </button>
    </div>
  );
};

export default Buttons;
