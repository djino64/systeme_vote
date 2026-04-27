type Props = {
  title: string;
  onClick?: () => void;
};

export default function Button({ title, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      {title}
    </button>
  );
}