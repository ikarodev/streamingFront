import { useState } from "react";

interface WordModalProps {
  content: string;
}

const WordModal = ({ content }: WordModalProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div>
      <span className="cursor-pointer text-yellow-400" onClick={openModal}>
        {content}
      </span>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
          <div className="bg-white w-3/4 laptop:w-1/3 p-6 rounded-lg relative">
            <h2 className="text-black text-2xl mb-4">Acessibilidade!</h2>
            <p className="text-black">
              "{content}".
            </p>

            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-black text-xl font-bold"
            >
              &times;
            </button>
          </div>
          <div
            onClick={closeModal}
            className="fixed inset-0 bg-black opacity-50"
          ></div>
        </div>
      )}
    </div>
  );
};

export default WordModal;
