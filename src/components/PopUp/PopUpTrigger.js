export default function PopUpTrigger({ onClick, className = "", offer }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-medium border! bg-white border-white/40 text-black min-w-fit w-auto py-2 px-12 my-4 rounded-2xl${className}`}
    >
      {`Je veux mon ${offer}`}
    </button>
  );
}
