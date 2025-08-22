"use client";

// Props interface for FormInput component
interface FormInputProps {
  label: string;
  type: string;
  name: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}


// FormInput component
export default function FormInput({
  label,
  type,
  name,
  value,
  placeholder,
  onChange,
  required = false,
}: FormInputProps) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-1" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full p-3 border border-gray-300 rounded-lg placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-colors"
      />
    </div>
  );
}
