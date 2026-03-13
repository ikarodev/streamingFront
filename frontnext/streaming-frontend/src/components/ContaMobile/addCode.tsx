import { useState, useRef } from "react";
import { GiCancel } from "react-icons/gi";

interface ConfirmationCodeInputProps {
  length: number;
  onComplete: (code: string) => void;
}

const AddCode = ({ length, onComplete }: ConfirmationCodeInputProps) => {
  const [values, setValues] = useState(Array(length).fill(""));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;
    if (value.match(/^[0-9]$/) || value === "") {
      const newValues = [...values];
      newValues[index] = value;
      setValues(newValues);
      setError(""); // Reset error on valid input

      if (value && index < length - 1) {
        inputsRef.current[index + 1]?.focus();
      }

      if (newValues.every((val) => val !== "")) {
        onComplete(newValues.join(""));
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (values.every((val) => val !== "")) {
      onComplete(values.join(""));
    } else {
      setError("Todos os campos devem ser preenchidos.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="flex justify-between mb-2">
        {values.map((value, index) => (
          <div key={index} className="w-10 h-12">
            <input
              ref={(el) => {
                inputsRef.current[index] = el;
              }}
              type="text"
              value={value}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              maxLength={1}
              className={`w-full h-full text-center text-white text-2xl bg-transparent border-b ${
                error ? "border-red-500" : "border-gray-50"
              } focus:outline-none focus:border-white`}
            />
          </div>
        ))}
      </div>
    </form>
  );
};

export default AddCode;
